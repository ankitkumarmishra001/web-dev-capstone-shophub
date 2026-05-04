// Footer.jsx  –  site-wide footer with links and tech stack note

const FOOTER_LINKS = [
  {
    title: 'Get to Know Us',
    links: ['About shopHub', 'Careers', 'Press Releases', 'Blog'],
  },
  {
    title: 'Customer Service',
    links: ['Help Centre', 'Returns', 'Track Order', 'Contact Us'],
  },
  {
    title: 'Shop With Us',
    links: ['Gift Cards', 'Sell on shopHub', 'Advertise', 'Affiliate'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Use', 'Cookie Settings', 'Accessibility'],
  },
]

function Footer() {
  return (
    <footer className="bg-[#131921] text-gray-400 mt-16 pt-10 pb-5">
      <div className="max-w-6xl mx-auto px-4">

        {/* link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
          {FOOTER_LINKS.map(section => (
            <div key={section.title}>
              <h4 className="text-white text-sm font-semibold mb-3">{section.title}</h4>
              {section.links.map(link => (
                <p
                  key={link}
                  className="text-xs mb-1.5 hover:text-white cursor-pointer transition-colors"
                >
                  {link}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="border-t border-gray-700 pt-4 text-center text-xs opacity-50">
          © 2026 shopHub. All rights reserved. &nbsp;|&nbsp;
          Built with React (Vite) · Tailwind CSS · Redux Toolkit · React Router
        </div>

      </div>
    </footer>
  )
}

export default Footer
