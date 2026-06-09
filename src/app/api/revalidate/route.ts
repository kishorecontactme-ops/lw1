import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { GraphQLClient, gql } from 'graphql-request';



// src/lib/sitecore-path-mapper.ts

const SITECORE_CONTENT_PREFIX = '/sitecore/content/DemoSites';
const DEFAULT_LOCALE = 'en';

// Initialize the Experience Edge GraphQL Client
const contextId = process.env.SITECORE_EDGE_CONTEXT_ID;
const edgeGraphQLUrl = `https://edge-platform.sitecorecloud.io/v1/content/api/graphql/v1?sitecoreContextId=${contextId || ''}`;
const edgeClient = new GraphQLClient(edgeGraphQLUrl);
const GET_ITEM_PATH_QUERY = gql`
query GetItemPath($id: String!, $language: String!) {
  item(path: $id, language: $language) {
    id
    name
    path
  }
}

`;
interface WebhookUpdate {
  identifier: string;
  entity_definition: string;
  operation: string;
  entity_culture: string;
}
export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');

  if (secret !== process.env.REVALIDATE_SECRET_TOKEN) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  try {
    const body = await request.json();
    //const rawBody = await request.text();
   // console.log('Received revalidation request with raw body:', rawBody);
     console.log('Received revalidation request with body:', body);
    const updates: WebhookUpdate[] = body?.updates || [];
    if (updates.length === 0) {
      return NextResponse.json({ message: 'No updates found in payload' }, { status: 200 });
    }
    // 2. Extract and Deduplicate Item IDs and Languages
    const uniqueItemsMap = new Map<string, { id: string; lang: string }>();

    updates.forEach((update) => {
      if (!update.identifier) return;

      // Sanitize the ID: strip out "-layout" suffixes to get the core item GUID
      const cleanId = update.identifier.replace('-layout', '');
      const lang = update.entity_culture || 'en';
      
      // Use a composite key to ensure uniqueness per item/language combination
      const compositeKey = `${cleanId}_${lang}`;
      uniqueItemsMap.set(compositeKey, { id: cleanId, lang });
    });
     
    const itemsToProcess = Array.from(uniqueItemsMap.values());
    const revalidatedPaths: string[] = [];

    // 3. Resolve and revalidate paths concurrently
    await Promise.allSettled(
      itemsToProcess.map(async (item) => {
        try {
        const edgeGraphQLUrl = `https://edge-platform.sitecorecloud.io/v1/content/api/graphql/v1?sitecoreContextId=${contextId}`;
         // Using native fetch bypasses legacy URL utilities entirely
          const response = await fetch(edgeGraphQLUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              query: GET_ITEM_PATH_QUERY,
              variables: {
                id: item.id,
                language: item.lang,
              },
            }),
            // Ensure Next.js doesn't cache this lookup itself
            cache: 'no-store', 
          });

          if (!response.ok) {
            throw new Error(`Edge API responded with status ${response.status}`);
          }
            const data = await response.json();
            
        console.log(`GraphQL response for item ${item.id} (${item.lang}):`, data);
          let routePath = data?.data?.item?.path;
           console.log(`Resolved path for item ${item.id} (${item.lang}):`, routePath);
          // If the item isn't a valid route/page, skip it silently
          if (!routePath) return;
          routePath = routePath.replace(SITECORE_CONTENT_PREFIX, '');
          // Build localized route if necessary
          let targetPath = item.lang === 'en' ? routePath : `/${item.lang}${routePath}`;
          targetPath = targetPath.replace('Home', 'en');
          console.log(`Revalidating path: ${targetPath} for item ${item.id} (${item.lang})`);
          // Trigger Next.js ISR Invalidation
          revalidatePath(targetPath); // Normalize trailing slash
          revalidatedPaths.push(targetPath);
        } catch (err) {
          // Log individual item resolution errors without blowing up the whole batch
          console.error(`Failed to resolve path for item ${item.id}:`, err);
        }
      })
    );

    //const pathToRevalidate = body?.path || searchParams.get('path');
    //const tagToRevalidate = body?.tag || searchParams.get('tag');

    // if (pathToRevalidate) {
    //   revalidatePath(pathToRevalidate);
    //   return NextResponse.json({ revalidated: true, path: pathToRevalidate, now: Date.now() });
    // }

   
    // 4. Return summary response back to Sitecore Edge
    return NextResponse.json({
      processed: true,
      total_updates_received: updates.length,
      distinct_items_evaluated: itemsToProcess.length,
      revalidated_paths: revalidatedPaths,
    });

    //return NextResponse.json({ message: 'Missing path or tag parameters' }, { status: 400 });

  } catch (err) {
    return NextResponse.json({ message: 'Error revalidating', error: err instanceof Error ? err.message : err }, { status: 500 });
  }
}