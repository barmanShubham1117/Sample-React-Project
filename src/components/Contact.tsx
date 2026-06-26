import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const btnClick = () => {
    console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);
    sendEmail();
  };

  const sendEmail = async () => {
    try {
      await emailjs.send("service_shg27ba", "template_9stp8si", { name, email, message }, "PBMfhTopebHjHHUfm")
      .then((result) => {
        console.log("Email sent:", result.text);
        alert("Email sent successfully!");
      })
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  return (
    <section id="contact" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold text-slate-900"
        >
          Contact Us
        </motion.h2>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-xl shadow-sm">
            <p className="text-slate-700">
              Have questions or partnership inquiries? Reach out and we'll get
              back within 48 hours.
            </p>
            <div className="mt-4">
              <div className="font-medium">Email</div>
              <div className="text-amber-500">hello@biteup.example</div>
            </div>
            <div className="mt-4">
              <div className="font-medium">Location</div>
              <div className="text-slate-600">
                Global · Local recommendations
              </div>
            </div>
          </div>

          <form className="p-6 bg-white rounded-xl shadow-sm">
            <input
              className="w-full p-3 border rounded-md"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="w-full p-3 border rounded-md mt-3"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <textarea
              className="w-full p-3 border rounded-md mt-3"
              placeholder="Message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button
              type="button"
              className="mt-3 px-4 py-2 bg-amber-400 text-white rounded-md"
              onClick={btnClick}
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
