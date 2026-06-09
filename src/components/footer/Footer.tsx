import {
  ComponentRendering,
  ComponentParams,
  Placeholder,
} from "@sitecore-content-sdk/nextjs";
import { FaLinkedinIn, FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Footer.css';

interface FooterProps {
  rendering: ComponentRendering;
  params: ComponentParams;
}

export const Default = ({ rendering }: FooterProps): React.JSX.Element => {
  return (
    <footer id="footer" className="global-footer container">
      <div className="wrapper">
        <nav className="component nav-button-link-list global-footer__additional-links">
          <div className="component-content">
            <Placeholder name="footer-nav"     rendering={rendering} />
            </div>
        </nav>
        <div className="component social-icon-link-list global-footer__social">
          <div className="component-content">
            <ul className="social-follow">
              <li>
                <a href="#">
                  <FaLinkedinIn size={30} />
                </a>
              </li>
              <li>
                <a href="#">
                  <FaXTwitter size={30} />
                </a>
              </li>
              <li>
                <a href="#">
                   <FaFacebook size={30} />
                </a>

              </li>
              <li>
                <a href="#">
                   <FaYoutube size={30} />
                </a>
              </li>
              <li>
                <a href="#">
                  <FaInstagram size={30} />
                </a>
              </li>
            </ul>
          </div>        
        </div>

        {/*footer-offices*/}
        <Placeholder name="footer-offices" rendering={rendering} />

         <div className="component global-footer__utility">
            <div className="component-content">
              <Placeholder name="footer-legal"   rendering={rendering} />
            </div>
        </div>
      </div>
    </footer>
  );
};