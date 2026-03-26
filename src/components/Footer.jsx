import { useState } from "react";
import "./Footer.css";

import usLang from "../assets/usLang.png";
import insta from "../assets/insta.png";
import linkedIn from "../assets/linkedIn.png";
import gpay from "../assets/gpay.png";
import card from "../assets/mastercard.png";
import paypal from "../assets/paypal.png";
import amex from "../assets/amex.png";
import ipay from "../assets/ipay.png";
import opay from "../assets/opay.png";

const Footer = () => {
  const [open, setOpen] = useState("");

  const toggle = (section) => {
    setOpen(open === section ? "" : section);
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettā muse.</p>

          <div className="subscribe">
            <input type="text" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        <div className="footer-right desktop-only">
          <div>
            <h4>CONTACT US</h4>
            <p>+44 221 133 5360</p>
            <p>customercare@mettamuse.com</p>
          </div>

          <div>
            <div>
              <img src={usLang} alt="" />
            </div>
            <small>
              Transactions will be completed in Euros and a currency reference
              is available on hover.
            </small>
          </div>
        </div>
      </div>

      <div className="mobile-only">
        <hr />

        <div className="mobile-section">
          <h4>CALL US</h4>
          <p>+44 221 133 5360 • customercare@mettamuse.com</p>
        </div>

        <hr />

        <div className="mobile-section">
          <h4>CURRENCY</h4>
          <div>
            <img src={usLang} alt="" />
          </div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <div className="footer-section">
          <div className="footer-title" onClick={() => toggle("muse")}>
            <h4>mettā muse</h4>
            <span className={`caret ${open === "muse" ? "open" : ""}`} />
          </div>

          <div className={`footer-content ${open === "muse" ? "show" : ""}`}>
            <p>About Us</p>
            <p>Stories</p>
            <p>Artisans</p>
            <p>Boutiques</p>
            <p>Contact Us</p>
            <p>EU Compliances Docs</p>
          </div>
        </div>

        <div className="footer-section">
          <div className="footer-title" onClick={() => toggle("links")}>
            <h4>QUICK LINKS</h4>
            <span className={`caret ${open === "links" ? "open" : ""}`} />
          </div>

          <div className={`footer-content ${open === "links" ? "show" : ""}`}>
            <p>Orders & Shipping</p>
            <p>Join/Login as a Seller</p>
            <p>Payment & Pricing</p>
            <p>Return & Refunds</p>
            <p>FAQs</p>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
          </div>
        </div>

        <div className="footer-section">
          <div className="footer-title" onClick={() => toggle("follow")}>
            <h4>FOLLOW US</h4>
            <span className={`caret ${open === "follow" ? "open" : ""}`} />
          </div>

          <div className={`footer-content ${open === "follow" ? "show" : ""}`}>
            <div className="social">
              <div>
                <img src={insta} alt="instaId" />
              </div>
              <div>
                <img src={linkedIn} alt="linkedInId" />
              </div>
            </div>

            <div className="desktop-only">
              <h4 className="mt">mettā muse ACCEPTS</h4>
              <div className="payments">
                <div>
                  <img src={gpay} alt="gpay" />
                </div>
                <div>
                  <img src={card} alt="card" />
                </div>
                <div>
                  <img src={paypal} alt="paypal" />
                </div>
                <div>
                  <img src={amex} alt="amex" />
                </div>
                <div>
                  <img src={ipay} alt="ipay" />
                </div>
                <div>
                  <img src={opay} alt="opay" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mobile-only">
        <h4 className="mt">mettā muse ACCEPTS</h4>
        <div className="payments">
          <div>
            <img src={gpay} alt="gpay" />
          </div>
          <div>
            <img src={card} alt="card" />
          </div>
          <div>
            <img src={paypal} alt="paypal" />
          </div>
          <div>
            <img src={amex} alt="amex" />
          </div>
          <div>
            <img src={ipay} alt="ipay" />
          </div>
          <div>
            <img src={opay} alt="opay" />
          </div>
        </div>
      </div>

      <p className="copyright">
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
