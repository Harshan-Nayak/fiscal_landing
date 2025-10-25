'use client';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetch('https://script.google.com/macros/s/AKfycbxaEYWS8rVls7jfjeaUaOEHP5pgJbw275ucXxl4h9Ooqwn1SrmpaBcPWTsjgfbnqVBx/exec', {
      method: 'POST',
      body: new URLSearchParams({
        'email': email
      })
    })
    .then(() => {
        setNotification({ message: 'Thanks! Your email has been saved.', type: 'success' });
        setEmail('');
        setTimeout(() => setNotification({ message: '', type: '' }), 5000);
    })
    .catch(() => {
        setNotification({ message: 'Error. Please try again.', type: 'error' });
        setTimeout(() => setNotification({ message: '', type: '' }), 5000);
    });
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[var(--bg-light)] group/design-root overflow-x-hidden" style={{fontFamily: 'Poppins, sans-serif'}}>
      {notification.message && (
        <div
          className={`fixed top-5 right-5 z-50 p-4 rounded-lg shadow-lg text-base font-semibold transition-all duration-300 ${
            notification.type === 'success' ? 'bg-[var(--brand-green)] text-[var(--text-dark)]' : 'bg-red-500 text-[var(--text-light)]'
          }`}
        >
          {notification.message}
        </div>
      )}
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between whitespace-nowrap px-8 py-4 bg-black text-[var(--text-light)] shadow-lg z-10 rounded-b-3xl relative">
          <div className="flex items-center gap-4 text-[var(--text-light)]">
            <div className="size-7">
              <img src="/fi.png" alt="Fiscal AI Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-[var(--text-light)] text-2xl font-bold tracking-tight font-['Montserrat']">Fiscal AI</h2>
          </div>
          <div className="flex flex-1 justify-end gap-4">
            <div className="hidden md:flex items-center gap-9">
              <a className="text-[var(--text-light)] text-base font-medium hover:text-[var(--brand-green)] transition-colors duration-200" href="#features" onClick={(e) => { e.preventDefault(); handleScrollTo('features'); }}>Features</a>
              <a className="text-[var(--text-light)] text-base font-medium hover:text-[var(--brand-green)] transition-colors duration-200" href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo('contact'); }}>Contact</a>
            </div>
            <div className="md:hidden flex items-center">
              <button className="text-[var(--text-light)]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
            <button className="hidden md:flex min-w-[100px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-11 px-5 bg-[var(--brand-green)] text-black text-base font-semibold leading-normal rounded-full shadow-md hover:bg-opacity-90 transition-all duration-200" onClick={() => handleScrollTo('contact')}>
              <span className="truncate">Request Demo</span>
            </button>
          </div>
          {isMenuOpen && (
            <div className="md:hidden absolute top-full right-0 mt-2 w-48 bg-black rounded-lg shadow-lg p-2">
              <a className="block text-[var(--text-light)] text-base font-medium hover:text-[var(--brand-green)] transition-colors duration-200 p-2" href="#features" onClick={(e) => { e.preventDefault(); handleScrollTo('features'); }}>Features</a>
              <a className="block text-[var(--text-light)] text-base font-medium hover:text-[var(--brand-green)] transition-colors duration-200 p-2" href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo('contact'); }}>Contact</a>
              <button className="w-full mt-2 min-w-[100px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-11 px-5 bg-[var(--brand-green)] text-black text-base font-semibold leading-normal rounded-full shadow-md hover:bg-opacity-90 transition-all duration-200" onClick={() => handleScrollTo('contact')}>
                <span className="truncate">Request Demo</span>
              </button>
            </div>
          )}
        </header>
        <div className="px-4 sm:px-6 py-8 md:px-10 md:py-12 flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col max-w-[1200px] w-full flex-1">
            <div className="@container mb-8 md:mb-12 rounded-3xl bg-[var(--module-bg)] shadow-[var(--module-shadow)] overflow-hidden">
              <div className="@[480px]:p-0">
                <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 items-start justify-end p-8 md:p-12" style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBv1SCmxCOkEUgWU8Fv9HhBYq3XtL7Fh_u4iC7Ln3Wiz1QByCiWRik2SYlNa0r5J49gq-2GJCs2D052K7ETS8dBPGDZPEgua_om_bv29nIVfFDv4uAO5QuznwcY4yYZGx9Cis1S5WlciTq4LB-eD1zJcwZfiBtpbf9hW7BcVnq1sjos4POycQO2K2X-b0LcW1tSdNmiQ6afi2u_3KIbjiB45DsfK_AOXtoMU2NaQXyCxTULO2pO1ujPhlOpMWPMoMfZLDGZeOwn_LyP")'}}>
                  <div className="flex flex-col gap-3 text-left">
                    <h1 className="text-[var(--brand-green)] text-5xl font-extrabold leading-tight tracking-[-0.033em] @[480px]:text-6xl uppercase font-['Montserrat']">
                      Simplifying Fiscal Compliance for Modern Businesses
                    </h1>
                    <p className="text-[var(--text-light)] text-lg font-normal leading-relaxed max-w-3xl opacity-90">
                      Fiscal AI automates your fiscal compliance processes, ensuring accuracy and efficiency across all jurisdictions. Focus on growing your business while we
                      handle the complexities of compliance.
                    </p>
                  </div>
                  <button className="flex min-w-[120px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-12 px-6 bg-[var(--brand-green)] text-black text-lg font-semibold leading-normal rounded-full shadow-md hover:bg-opacity-90 transition-all duration-200" onClick={() => handleScrollTo('contact')}>
                    <span className="truncate">Get Started</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="mb-8 md:mb-12 rounded-3xl bg-[var(--module-bg)] shadow-[var(--module-shadow)] p-6 sm:p-8 md:p-12">
              <h2 className="text-[var(--text-dark)] text-2xl sm:text-3xl font-bold leading-tight tracking-tight mb-4 font-['Montserrat']">
                The Fiscal Compliance Challenge
              </h2>
              <p className="text-[var(--text-dark)] text-base sm:text-lg font-normal leading-relaxed opacity-90">
                Businesses often struggle with the complexities of fiscal compliance, facing challenges such as manual processes, multi-jurisdictional regulations, and the risk of
                errors leading to penalties. Fiscal AI addresses these issues by providing an automated, comprehensive solution.
              </p>
            </div>
            <div id="features" className="mb-8 md:mb-12 rounded-3xl bg-[var(--module-bg)] shadow-[var(--module-shadow)] p-6 sm:p-8 md:p-12">
              <h2 className="text-[var(--text-dark)] text-2xl sm:text-3xl font-bold leading-tight tracking-tight mb-4 sm:mb-6 font-['Montserrat']">
                Our Solution: Automated Fiscal Compliance
              </h2>
              <div className="flex flex-col gap-4 mb-6 sm:mb-8">
                <h1 className="text-[var(--text-dark)] tracking-tight text-3xl sm:text-4xl font-extrabold leading-tight @[480px]:text-5xl max-w-[720px] font-['Montserrat']">
                  Key Features
                </h1>
                <p className="text-[var(--text-dark)] text-base sm:text-lg font-normal leading-relaxed max-w-[720px] opacity-90">
                  Fiscal AI offers a suite of features designed to streamline and automate your fiscal compliance, ensuring accuracy and reducing risks.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="flex flex-col p-6 rounded-xl bg-[var(--bg-light)] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <span className="material-symbols-outlined text-[var(--brand-green)] text-4xl mb-3">shield_person</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[var(--text-dark)] text-xl font-semibold leading-tight font-['Montserrat']">Automated Compliance</h2>
                    <p className="text-[#555555] text-base font-normal leading-relaxed">Automates compliance tasks, reducing manual effort and ensuring timely submissions.</p>
                  </div>
                </div>
                <div className="flex flex-col p-6 rounded-xl bg-[var(--bg-light)] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <span className="material-symbols-outlined text-[var(--brand-green)] text-4xl mb-3">public</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[var(--text-dark)] text-xl font-semibold leading-tight font-['Montserrat']">Multi-Jurisdiction Support</h2>
                    <p className="text-[#555555] text-base font-normal leading-relaxed">
                      Supports compliance across multiple jurisdictions, simplifying management for businesses operating in various regions.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col p-6 rounded-xl bg-[var(--bg-light)] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <span className="material-symbols-outlined text-[var(--brand-green)] text-4xl mb-3">data_thresholding</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[var(--text-dark)] text-xl font-semibold leading-tight font-['Montserrat']">Real-time Monitoring</h2>
                    <p className="text-[#555555] text-base font-normal leading-relaxed">Provides real-time monitoring of compliance status, alerting you to any potential issues.</p>
                  </div>
                </div>
                <div className="flex flex-col p-6 rounded-xl bg-[var(--bg-light)] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <span className="material-symbols-outlined text-[var(--brand-green)] text-4xl mb-3">extension</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[var(--text-dark)] text-xl font-semibold leading-tight font-['Montserrat']">Integration Ready</h2>
                    <p className="text-[#555555] text-base font-normal leading-relaxed">Seamlessly integrates with your existing systems, ensuring a smooth and efficient workflow.</p>
                  </div>
                </div>
                <div className="flex flex-col p-6 rounded-xl bg-[var(--bg-light)] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <span className="material-symbols-outlined text-[var(--brand-green)] text-4xl mb-3">bug_report</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[var(--text-dark)] text-xl font-semibold leading-tight font-['Montserrat']">Error Reduction</h2>
                    <p className="text-[#555555] text-base font-normal leading-relaxed">Minimizes errors through automation and validation, reducing the risk of penalties.</p>
                  </div>
                </div>
                <div className="flex flex-col p-6 rounded-xl bg-[var(--bg-light)] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <span className="material-symbols-outlined text-[var(--brand-green)] text-4xl mb-3">verified_user</span>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-[var(--text-dark)] text-xl font-semibold leading-tight font-['Montserrat']">Data Security</h2>
                    <p className="text-[#555555] text-base font-normal leading-relaxed">Ensures all your financial data is protected with industry-leading security protocols.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-8 md:mb-12 rounded-3xl bg-[var(--module-bg)] shadow-[var(--module-shadow)] p-6 sm:p-8 md:p-12">
              <h2 className="text-[var(--text-dark)] text-2xl sm:text-3xl font-bold leading-tight tracking-tight mb-4 font-['Montserrat']">
                Who We Serve
              </h2>
              <p className="text-[var(--text-dark)] text-base sm:text-lg font-normal leading-relaxed mb-6 sm:mb-8 opacity-90">Fiscal AI is designed to meet the needs of a wide range of businesses, including:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">apartment</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Small to medium-sized businesses</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Businesses with limited resources for complex compliance tasks. Cost-effective automation, reducing the need for extensive in-house expertise.</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">shopping_cart</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">E-commerce companies</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Deals with varying tax rules for online sales across different regions. Automated sales tax calculation and remittance for diverse product catalogs and customer bases.</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">storefront</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Multi-location retailers</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Operates multiple physical stores, each with unique local tax regulations. Centralized compliance management for all locations, ensuring local regulatory adherence.</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">groups</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Companies operating across jurisdictions</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Faces a complex web of international and regional fiscal laws. Streamlined compliance processes adaptable to diverse global fiscal landscapes.</p>
                </div>
              </div>
            </div>
            <div className="mb-8 md:mb-12 rounded-3xl bg-[var(--module-bg)] shadow-[var(--module-shadow)] p-6 sm:p-8 md:p-12">
              <h2 className="text-[var(--text-dark)] text-2xl sm:text-3xl font-bold leading-tight tracking-tight mb-4 font-['Montserrat']">
                Value Proposition
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">timer</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Time Savings</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Automated processes drastically reduce manual labor hours spent on compliance. Reallocate valuable employee time to strategic, revenue-generating activities.</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">paid</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Penalty Reduction</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Minimizes errors and ensures timely submissions, avoiding costly fines. Protect financial assets and improve cash flow by preventing unnecessary expenditures.</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">verified</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Peace of Mind</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Consistent and accurate compliance reduces stress and uncertainty for business owners. Foster a secure operational environment, allowing for confident business expansion.</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-light)] shadow-sm p-5 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined filled text-[var(--brand-green)] text-3xl">trending_up</span>
                    <h3 className="text-[var(--text-dark)] text-lg font-semibold font-['Montserrat']">Business Focus</h3>
                  </div>
                  <p className="text-[#555555] text-base font-normal leading-relaxed">Offloads compliance burdens, freeing leadership to concentrate on core objectives. Accelerate growth and innovation by dedicating resources to what matters most.</p>
                </div>
              </div>
            </div>
            <div id="contact" className="@container rounded-3xl bg-[var(--module-bg)] shadow-[var(--module-shadow)]">
              <div className="flex flex-col justify-end gap-4 sm:gap-6 px-6 py-8 sm:px-8 sm:py-10 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20 bg-gradient-to-br from-[#f5f5f5] to-[#f0f0f0] rounded-3xl">
                <div className="flex flex-col gap-3 text-center">
                  <h1 className="text-[var(--text-dark)] tracking-tight text-3xl sm:text-4xl font-extrabold leading-tight @[480px]:text-5xl max-w-[720px] mx-auto font-['Montserrat']">
                    Ready to Simplify Your Fiscal Compliance?
                  </h1>
                  <p className="text-[var(--text-dark)] text-base sm:text-lg font-normal leading-relaxed max-w-[720px] mx-auto opacity-90">Sign up for a free trial or contact us for more information.</p>
                </div>
                <div className="flex flex-1 justify-center">
                  <form onSubmit={handleSubmit} className="flex flex-col min-w-40 h-12 sm:h-14 max-w-[560px] w-full @[480px]:h-16 bg-[var(--module-bg)] rounded-full shadow-md focus-within:ring-2 focus-within:ring-[var(--brand-green)] transition-all duration-200">
                    <div className="flex w-full flex-1 items-stretch h-full">
                      <input
                        type="email"
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[var(--text-dark)] focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-[#888888] px-4 sm:px-6 pr-2 text-sm sm:text-base font-normal leading-normal rounded-l-full"
                        placeholder="ENTER YOUR EMAIL"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <div className="flex items-center justify-center pr-2">
                        <button type="submit" className="flex min-w-[120px] max-w-[480px] w-full cursor-pointer items-center justify-center overflow-hidden h-[calc(100%-6px)] sm:h-[calc(100%-8px)] px-4 sm:px-6 bg-[var(--brand-green)] text-black text-sm sm:text-base font-semibold leading-normal rounded-full shadow-md hover:bg-opacity-90 transition-all duration-200">
                          <span className="truncate">Get Started</span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="bg-black text-white py-4 mt-8 rounded-t-3xl">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6">
            <a href="#" className="text-xs sm:text-sm hover:text-[var(--brand-green)] transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs sm:text-sm hover:text-[var(--brand-green)] transition-colors">Terms of Service</a>
            <a href="#" className="text-xs sm:text-sm hover:text-[var(--brand-green)] transition-colors">Contact Us</a>
          </div>
          <p className="mt-2 text-xs sm:text-sm opacity-75">© 2025 Fiscal AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

