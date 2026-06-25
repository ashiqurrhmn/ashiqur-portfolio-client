import Image from "next/image";
import { portfolioData } from "@/lib/data";
import FadeInBox from "@/components/FadeInBox";

export default async function Contact() {
  let dbData = {};
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`, { cache: 'no-store' });
    if (res.ok) {
      dbData = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch contact info:", error);
  }

  return (
    <section className="contact-area" style={{ paddingTop: "80px" }}>
      <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-6">
        {/* Contact Infos */}
        <div className="w-full lg:w-[290px] flex-shrink-0">
          <FadeInBox delay={0.1}>
            <div className="contact-infos">
              <h3>Contact Info</h3>
              <ul className="contact-details">
                <li className="flex items-center gap-6">
                  <div className="icon-box shadow-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </div>
                  <div className="right">
                    <span>Email Me</span>
                    <h4>
                      <a href={`mailto:${dbData.email || portfolioData.contact.email}`} className="hover:text-[#00f7ff] transition-colors">
                        {dbData.email || portfolioData.contact.email}
                      </a>
                    </h4>
                  </div>
                </li>

                <li className="flex items-center gap-6">
                  <div className="icon-box shadow-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div className="right">
                    <span>Contact Me</span>
                    <h4>
                      <a href={`tel:${dbData.phone || portfolioData.contact.phone}`} className="hover:text-[#00f7ff] transition-colors">
                        {dbData.phone || portfolioData.contact.phone}
                      </a>
                    </h4>
                  </div>
                </li>

                <li className="flex items-center gap-6">
                  <div className="icon-box shadow-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div className="right">
                    <span>Location</span>
                    <h4>{dbData.location || portfolioData.contact.location}</h4>
                  </div>
                </li>
              </ul>

              <h3 className="mt-12">Social Info</h3>
              <ul className="social-links flex items-center gap-5">
                <li>
                  <a className="shadow-box" href={dbData.social_github || portfolioData.socials.github} target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  </a>
                </li>
                <li>
                  <a className="shadow-box" href={dbData.social_linkedin || portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                </li>
                <li>
                  <a className="shadow-box" href={dbData.social_twitter || portfolioData.socials.twitter} target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5 2.8 12 3 10c1.4.6 3 .5 4 .2C3 7.8 4 4 4 4c2.4 3 5.5 5.2 9 5.5C12.5 4.5 15.4 3 18 5c1.2-.5 2.4-1.2 3.5-2.1-.5 1.4-1.4 2.5-2.5 3.1z"/></svg>
                  </a>
                </li>
              </ul>
            </div>
          </FadeInBox>
        </div>

        {/* Contact Form */}
        <div className="contact-form flex-1 w-full lg:max-w-[765px]">
          <FadeInBox delay={0.3}>
            <div className="shadow-box relative p-6 md:p-10">
              <Image src="/images/bg1.png" alt="BG" className="bg-img" width={600} height={400} />
              <Image
                src="/images/icon3.png"
                alt="Icon"
                width={20}
                height={20}
                className="absolute top-[-40px] right-6 md:right-[-650px]"
                style={{ zIndex: 2 }}
              />
              <h1 className="text-3xl md:text-[44px] text-white mb-6 md:mb-[30px] font-medium leading-tight">Let&apos;s work <span className="text-[var(--primary)]">together.</span></h1>
              <form>
                <div className="input-group">
                  <input type="text" name="full-name" placeholder="Name *" />
                </div>
                <div className="input-group">
                  <input type="email" name="email" placeholder="Email *" />
                </div>
                <div className="input-group">
                  <input type="text" name="subject" placeholder="Your Subject *" />
                </div>
                <div className="input-group">
                  <textarea name="message" placeholder="Your Message *"></textarea>
                </div>
                <div className="input-group">
                  <button className="theme-btn" type="submit">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </FadeInBox>
        </div>
      </div>
    </section>
  );
}
