import React from 'react'
import './Contact.css'
import { Result } from 'postcss'

const Contact = () => {

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a message <i class="ri-mail-fill"></i></h3>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat, corrupti atque maxime repellat soluta autem, id itaque ex, sed temporibus iste! Nam consequuntur odit perferendis praesentium eum quas ab laboriosam aliquid, nobis corporis. Voluptatum quae odio vero et, quis illum, iusto minima quibusdam mollitia enim maxime nemo, est dignissimos! Explicabo facere nam fuga repellendus quis temporibus hic aperiam consequatur at.</p>
        <ul>
            <li><i class="ri-mail-open-fill"></i> Contact@gmail.com</li>
            <li><i class="ri-phone-fill"></i> +123 456 789</li>
            <li> <i class="ri-map-pin-2-fill"></i> Cambridge,USD</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
            <label>Your Nanme</label>
            <input type="text" name='name' placeholder='Enter your name' required />
            <label>Your Number</label>
            <input type="tel" name='phone' placeholder='Enter your mobile number' required />
            <label>Write your Message here</label>
            <textarea type="text" name='message' placeholder='Enter your message' cols= "3" rows= "6" required ></textarea>
            <button type='submit' className='btn dark-btn'>Submit Now <i class="ri-arrow-right-line"></i>
            </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
