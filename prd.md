# SIDISM — Corporate Website
## Final Product Requirements Document (PRD)

**Version:** 1.2 — Launch Edition  
**Project:** SIDISM Corporate Website & Lead Generation Platform  
**Business Type:** Customer-first B2B Solutions Company  
**Target Markets:** India and International  
**Primary Objective:** Establish business credibility, generate qualified enquiries and support customer acquisition.  
**Priority:** Build and launch quickly, without compromising essential quality or security.

---

# 1. Project Vision

SIDISM is a customer-first B2B solutions company focused on understanding business challenges and delivering practical, reliable solutions.

The website will serve as SIDISM's official digital presence and primary inbound customer-acquisition channel.

The website must communicate:

- We understand business problems before proposing solutions.
- We focus on practical and appropriate solutions rather than selling unnecessary services.
- We value quality, transparency and accountability.
- We work with businesses to understand their requirements and deliver agreed outcomes.
- We aim to establish long-term business relationships.

**Recommended tagline:**

"Understand the Challenge. Deliver the Solution."

# 2. Primary Website Objectives

1. Establish a professional and trustworthy business presence.
2. Explain SIDISM's approach and capabilities clearly.
3. Attract startups, SMEs and other businesses seeking technology and operational solutions.
4. Encourage prospective customers to contact SIDISM.
5. Capture and manage business enquiries reliably.
6. Provide a flexible foundation for adding services and capabilities as the business grows.

# 3. Target Audience

The initial website will address:

- Startup founders and entrepreneurs.
- Small and medium-sized business owners.
- Operations and technology managers.
- Growing businesses seeking software or digital improvements.
- International companies seeking an implementation partner in India.

The website must use clear, professional business English that is understandable to both technical and non-technical decision-makers.

# 4. Launch Services

The website will initially present three broad service categories.

## 4.1 Technology & Software Solutions

Potential areas of work include:

- Custom software development.
- Web application development.
- Business-specific software solutions.
- API and system integrations.
- Internal business tools.
- Process and workflow improvements through software.

## 4.2 AI & Workflow Automation

Potential areas of work include:

- Business process automation.
- AI-assisted workflows.
- Repetitive task automation.
- Data processing and reporting automation.
- Integration of suitable AI services into business workflows.
- Intelligent business tools.

## 4.3 Digital Business Solutions

Potential areas of work include:

- Business websites.
- Digital platforms.
- Website improvements.
- Digital workflow solutions.
- Business system integrations.
- Other appropriate digital solutions.

**Important publishing rule:** These categories describe the areas SIDISM is prepared to explore and serve. Individual capabilities must only be advertised when they can genuinely be delivered. Do not claim expertise, certifications, delivery capacity or experience without evidence.

The service architecture must remain flexible so that additional services can be introduced later.

# 5. Website Structure

The first release will contain the following pages:

## 5.1 Home — `/`

The homepage must include:

1. Navigation header with SIDISM branding.
2. Hero section introducing SIDISM and its value proposition.
3. Primary CTA: "Discuss Your Project".
4. Secondary CTA: "Explore Our Solutions".
5. Three core service categories.
6. Business value propositions.
7. Seven-stage working methodology.
8. Compact industries/applications section.
9. Frequently asked questions.
10. Final enquiry CTA and footer.

## 5.2 About — `/about`

Explain:

- What SIDISM stands for as a business.
- Our customer-first philosophy.
- Our approach to understanding business challenges.
- Our commitment to transparency and accountability.
- Our focus on practical, appropriate solutions.
- Our long-term vision.

Do not include a founder biography unless separately approved.

## 5.3 Solutions — `/solutions`

Present the three launch service categories with:

- Clear descriptions.
- Business problems they may address.
- Examples of potential applications.
- A CTA to discuss requirements.

Avoid exaggerated marketing claims and unsupported technical promises.

Individual service-detail pages can be added after the initial launch.

## 5.4 How We Work — `/how-we-work`

Present the seven-stage delivery methodology:

1. **Discover:** Understand the business, objectives and challenges.
2. **Analyse:** Examine the problem, requirements and feasibility.
3. **Propose:** Define the solution, scope, timeline and commercial terms.
4. **Build:** Develop the agreed solution.
5. **Test:** Perform quality assurance and validate agreed requirements.
6. **Deliver:** Complete the handover and provide relevant documentation.
7. **Support:** Provide support and improvements according to the agreed engagement.

## 5.5 Contact — `/contact`

Provide a simple and professional enquiry form.

Required fields:

- Full name.
- Business email.
- Project description.
- Privacy consent.

Optional fields:

- Company name.
- Country.
- Phone or WhatsApp number.
- Service category.

The form must work reliably on desktop and mobile.

After successful submission, display a clear confirmation message. Do not promise a specific response time until an operational response commitment has been established.

## 5.6 Privacy Policy — `/privacy-policy`

Explain:

- What information is collected.
- Why information is collected.
- How enquiry information is used.
- How information is stored and protected.
- Data retention practices.
- How individuals can request access, correction or erasure.
- Relevant privacy contact information.

The policy must be reviewed for applicable Indian and international privacy requirements before launch.

## 5.7 Terms of Service — `/terms-of-service`

Cover:

- Website usage.
- Intellectual property.
- Accuracy and limitations of website information.
- Enquiry and communication disclaimers.
- Appropriate limitations of liability.
- Applicable legal provisions.

The terms must be reviewed before publication.

# 6. Visual Design Requirements

The website must look like a credible, modern technology and business solutions company.

## Design direction

- Premium, modern and professional.
- Minimal and uncluttered.
- Strong typography.
- Consistent spacing.
- Clear content hierarchy.
- Thoughtful use of colour.
- Smooth but restrained interactions.
- Excellent mobile responsiveness.

## Recommended colour palette

| Purpose | Colour |
|---|---|
| Main background | `#F3F6FA` |
| Card background | `#FFFFFF` |
| Dark sections | `#101A2C` |
| Primary brand blue | `#1E40AF` |
| Secondary blue | `#3B82F6` |
| Accent teal | `#16A085` |
| Primary text | `#172033` |
| Secondary text | `#525D70` |

Typography: Inter or a comparable professional sans-serif font.

The design must be responsive across mobile, tablet and desktop.

Avoid excessive animations, large stock-photo banners and unnecessary visual effects.

# 7. Technical Architecture

## Recommended stack

| Component | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| UI | React |
| Styling | Tailwind CSS |
| Form validation | Zod |
| Database | PostgreSQL |
| ORM | Prisma |
| Hosting | Vercel |
| Transactional email | Resend or equivalent |
| Error monitoring | Sentry |
| Analytics | Plausible or Umami |

Use a maintainable architecture with a clear separation between components, pages, configuration and backend functionality.

The stack can be adjusted if a simpler, reliable implementation gets us live faster without compromising essential requirements.

# 8. Contact Form and Enquiry Management

This is a critical website feature.

When a prospective customer submits an enquiry:

1. Validate the submitted information on the server.
2. Store the enquiry in the database.
3. Generate a unique enquiry reference.
4. Send an email notification to SIDISM's verified business email.
5. Display a confirmation to the customer.
6. Where configured and tested, send a confirmation email to the customer.

**Reliability requirement:** Database storage must not depend on successful email delivery. If the email provider fails, retain the enquiry and provide a mechanism for retrying the notification.

Implement:

- Server-side validation.
- Spam protection and rate limiting.
- Duplicate submission protection.
- Secure handling of personal information.
- Restricted access to enquiry records.
- Appropriate error logging.

For the first release, the enquiry records can be managed through a secure database administration workflow or an existing protected tool. A custom `/internal/enquiries` dashboard is not a launch requirement.

# 9. Security and Privacy

Minimum requirements:

- HTTPS enabled.
- No exposed API secrets or credentials.
- Server-side input validation.
- Secure database credentials.
- Protection against spam and automated submissions.
- Appropriate security headers.
- Restricted access to business enquiry information.
- No unnecessary collection of personal information.
- Documented data retention and erasure process.
- Backups of important business enquiry data.

**Proposed lead retention:** 12 months for unconverted enquiries, subject to applicable legal review and any necessary exceptions.

Use cookieless analytics as the initial preference. If cookie-based analytics are introduced, implement the necessary consent controls.

# 10. SEO and Performance

The website must be search-engine friendly from launch.

Requirements:

- Unique page titles and descriptions.
- Appropriate heading hierarchy.
- Canonical URLs.
- XML sitemap.
- Robots.txt.
- Social sharing metadata.
- Search Console verification.
- Optimised images.
- Mobile-friendly layouts.
- Fast page loading.
- Accessible navigation and forms.

Do not create artificial reviews, ratings or structured data.

Performance targets should be pursued, but actual performance must be measured after deployment rather than claimed without testing.

# 11. Content and Brand Integrity

These rules apply throughout the website:

- No fabricated customer testimonials.
- No invented client logos.
- No false claims about years of experience.
- No invented employee or team numbers.
- No unsupported certifications.
- No misleading case studies.
- No unverified service guarantees.
- No fake project screenshots.
- No claims of capabilities that SIDISM cannot genuinely deliver.

The website should communicate confidence through clarity, professionalism and a transparent working process.

# 12. Launch Scope and Deferred Features

The following are deliberately excluded from the initial release:

- Customer login portal.
- Customer project dashboard.
- Online payments.
- E-commerce.
- Subscription platform.
- Full CRM.
- Multi-role CMS.
- Large blog or knowledge centre.
- Complex custom animations.
- Extensive industry-specific landing pages.
- Custom internal enquiry dashboard.

These features can be considered after customer acquisition and business requirements justify them.

# 13. Development and Launch Sequence

## Phase 1 — Finalise Foundation

- Confirm brand assets and tagline.
- Confirm service descriptions.
- Confirm domain.
- Confirm business email.
- Finalise website copy.
- Establish the design system.

## Phase 2 — Build Website

- Set up the application.
- Build the common header and footer.
- Build all launch pages.
- Implement responsive layouts.
- Add navigation and CTAs.
- Implement SEO metadata.

## Phase 3 — Enquiry Functionality

- Implement contact form.
- Add server-side validation.
- Connect database.
- Configure email notifications.
- Add spam protection.
- Test failure handling.

## Phase 4 — Quality Assurance

- Test every page.
- Test mobile and desktop layouts.
- Test all navigation links.
- Test form submission.
- Test email delivery.
- Review privacy and terms pages.
- Check accessibility and performance.
- Verify security settings.

## Phase 5 — Production Launch

- Connect the verified production domain.
- Configure HTTPS.
- Deploy the production build.
- Verify the website using the real domain.
- Submit the sitemap to Google Search Console.
- Test the live enquiry process.
- Confirm that business notifications are arriving correctly.

# 14. Final Launch Acceptance Criteria

The website can be considered ready for launch when:

1. All launch pages are accessible.
2. The design is professional and responsive.
3. No placeholder text or broken links remain.
4. The website works on common mobile and desktop screen sizes.
5. The contact form successfully captures enquiries.
6. Enquiry information is stored securely.
7. Email notifications have been tested.
8. HTTPS is active.
9. Privacy Policy and Terms are published following appropriate review.
10. Search-engine metadata and sitemap are configured.
11. No fabricated business claims are present.
12. The production domain is verified and working.

---

# 15. Post-Launch Direction

The website is the foundation of SIDISM's customer-acquisition process, not the end of the project.

After launch:

- Continue direct outreach to prospective customers.
- Use the website as the official destination in sales communications.
- Record the questions and objections raised by prospects.
- Identify which services generate genuine interest.
- Improve website messaging based on actual customer feedback.
- Add service pages when demand and delivery capability are validated.
- Develop case studies only from genuine completed engagements with appropriate permission.
- Introduce CRM and automation when enquiry volume justifies them.
- Improve the business based on customer satisfaction and measurable results.

**Final guiding principle:**

Build what is necessary to establish trust and capture business enquiries. Get SIDISM online as soon as the essential requirements pass testing. Use real customer conversations to determine what should be built and improved next.

**Document Status:** Final recommended launch specification — ready for implementation, with domain, contact details and legal review to be confirmed before production launch.