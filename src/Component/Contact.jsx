import React, { useState } from 'react'
import emailjs from "@emailjs/browser"
import { toast } from 'sonner';
const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;
emailjs.init("ee7woe6q-ISM6iOiN");



const Contact = () => {

  const [form, setForm] = useState({
    user_name: "",
    user_email: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});


  const validate = () => {
    let newErrors = {};

    // Name validation
    if (!form.user_name.trim()) {
      newErrors.user_name = "Name is required";
    }

    // Email validation
    if (!form.user_email.trim()) {
      newErrors.user_email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.user_email)) {
      newErrors.user_email = "Invalid email format";
    }

    // Message validation
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    emailjs.send(
      SERVICE_ID,

      TEMPLATE_ID,
      form,
      {
        publicKey: PUBLIC_KEY,


      }
    )
      .then(() => {
        toast("Message sent successfully ✅");
        setForm({ user_name: "", user_email: "", message: "" });
      })
      .catch((err) => {
        console.log("ERROR:", err);
        toast("Failed to send ❌");
      });
  }

  return (
    <section className=' '>
      <div className='flex justify-center '>
        <h1 className='text-5xl mt-28 font-mono font-semibold'>Contact</h1>

      </div>
      <div className='flex justify-center mt-20  '>
        <form onSubmit={handleSubmit} className="flex justify-center flex-col gap-4 w-96  border-2 p-4 py-10 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/20   p-6 rounded-xl   backdrop-blur-xl px-10">
          <input
            type="text"

            name="user_name"
            placeholder="Your Name"
            value={form.user_name}
            onChange={handleChange}
            className="p-2 border text-black rounded-md  "
          />
          {errors.user_name && (
            <p className="text-red-500 text-sm">{errors.user_name}</p>
          )}

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            value={form.user_email}
            onChange={handleChange}
            className="p-2 border text-black rounded-md"
          />
          {errors.user_email && (
            <p className="text-red-500 text-sm">{errors.user_email}</p>
          )}

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="p-2 border text-black rounded-md"
          />
          {errors.message && (
            <p className="text-red-500 text-sm">{errors.message}</p>
          )}
          <div className='bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center '>
            <button type="submit" disabled={loading} className=" w-full m-0.5 text-white p-2 rounded-lg bg-black">
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
