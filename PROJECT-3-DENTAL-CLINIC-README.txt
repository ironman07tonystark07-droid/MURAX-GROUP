MURAX GROUP — PROJECT 3: DENTAL CLINIC
=======================================

Project concept: Clarity Dental Studio
Status: Premium responsive front-end demo built.

Files added/updated:
- demos/dental-clinic.html (replaced basic concept with complete multi-section website)
- demos/dental.css (new independent stylesheet; does not affect Real Estate or Tiffin demos)
- demos/dental.js (new independent interactions)

Features:
- Responsive navigation with mobile menu
- Hero and custom inline tooth illustration (no external image dependency)
- Care principles, approach, treatment areas, patient experience, team placeholder
- FAQ accordion using native accessible details/summary
- Demo appointment enquiry form with validation and on-page confirmation
- Back-to-top control
- Demo notice and medical-content safeguards
- Back link to MURAX homepage

Important limitations:
- This is a fictional portfolio demo, not a real clinic.
- No real dentist names, credentials, clinic address, prices, patient reviews or contact number are invented.
- Form does not transmit or store enquiries and does not book appointments.
- No backend is connected.
- Replace demo content with verified client details and connect a real booking/contact service before commercial launch.

Deployment:
Upload the CONTENTS of the MURAX-GROUP folder to the existing MURAX repository root, replacing only files that have changed and adding the two new files dental.css and dental.js in demos/.
Do not upload the outer MURAX-GROUP folder as a nested folder if the repository currently serves from its root.
The main MURAX homepage and the ZESTA/OUR GYM links have been preserved in this package.


REFINEMENT UPDATE:
- Warmer ivory / deeper sage / dark green palette; reduced stark-white feel.
- Increased body, heading, navigation, form and FAQ font sizes for improved readability.
- Added local dental consultation and clinic interior image assets under demos/images/.
- Added subtle card hover and scroll-reveal animations with reduced-motion support.
- Header logo and floating back-to-top now use a direct, reliable scrollTo(0, 0) action.
- Kept all new CSS/JS scoped to the Dental Clinic page; other demo pages are not modified.
