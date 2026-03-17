import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#1e1e1e] text-[#d4d4d4] mt-20">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 sm:py-20 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8 sm:gap-12 text-sm sm:text-base">

        {/* Column 1 */}
        <div className="space-y-4">
          <h3 className="text-[#007acc] font-semibold text-lg sm:text-xl mb-4 sm:mb-6">All Vendors</h3>
          {[
            "CompTIA Security+ Practice Test",
            "SY0-701 Dumps",
            "AZ-104 Dumps",
            "Video Courses",
            "CompTIA Network+ Practice Test",
            "200-301 Dumps",
            "SAA-C03 Dumps",
            "Comptia A+ Practice Test",
          ].map((item, index) => (
            <p key={index} className="hover:text-[#007acc] cursor-pointer">{item}</p>
          ))}
        </div>

        {/* Column 2 */}
        <div className="space-y-4">
          <h3 className="text-[#007acc] font-semibold text-lg sm:text-xl mb-4 sm:mb-6">Certifications</h3>
          {[
            "AI-900 Dumps",
            "DP-700 Dumps",
            "Cisco CCNA Practice Test",
            "AI-102 Dumps",
            "Cisco CCNP Enterprise",
            "N10-009 Dumps",
            "Amazon AWS Architect Associate",
            "AZ-900 Dumps",
          ].map((item, index) => (
            <p key={index} className="hover:text-[#007acc] cursor-pointer">{item}</p>
          ))}
        </div>

        {/* Column 3 */}
        <div className="space-y-4">
          <h3 className="text-[#007acc] font-semibold text-lg sm:text-xl mb-4 sm:mb-6">Company</h3>
          {[
            "Blog",
            "Contact Us",
            "Share VCE File",
            "Free Practice Tests",
            "Terms of Service",
            "Privacy Policy",
            "Sitemap",
          ].map((item, index) => (
            <p key={index} className="hover:text-[#007acc] cursor-pointer">{item}</p>
          ))}
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#252526] text-center py-6 sm:py-10 text-sm sm:text-base">
        <p className="text-gray-500">© 2026 ExamCollection</p>
      </div>

    </footer>
  )
}

export default Footer