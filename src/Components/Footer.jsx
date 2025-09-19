import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FiPhone } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-800 py-10 px-6 m-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-green-700 mb-4">
            Contact Us
          </h3>
          <p className="flex items-center gap-2 mb-2">
            <MdEmail className="text-green-700" /> support@director.in
          </p>
          <p className="flex items-center gap-2 mb-2">
            <FiPhone className="text-green-700" /> +91-1234567890
          </p>
          <p className="flex items-start gap-2">
            <MdLocationOn className="text-green-700 mt-1" />
            Rupeenar Nigdi Pune
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-green-700 mb-4">Company</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-green-700">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-700">
                Media Coverage
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-700">
                Blog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-green-700 mb-4">For You</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-green-700">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-700">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-700">
                Terms And Conditions
              </a>
            </li>
          </ul>
          <div className="flex gap-4 mt-4 text-green-700 text-xl">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaYoutube />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-green-700 mb-4">
            Location
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-green-700">
                Parbhani
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-700">
                Pune
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 mt-8 border-t pt-4">
        © Director. Powered by Egreen, India. All rights reserved
      </div>
    </footer>
  );
}
