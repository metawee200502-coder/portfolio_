/**
 * Thai for every sentence on the site, keyed by the English text. <T> and <Title> look words up here,
 * and the build stops if one is missing. Product names, technologies and course titles stay in English.
 * In headings, | marks a place where the line may break without a space.
 */
export const th: Record<string, string> = {
  // Shared
  "Skip to content": "ข้ามไปยังเนื้อหา",
  "Works": "ผลงาน",
  "Expertise": "ความเชี่ยวชาญ",
  "About": "เกี่ยวกับฉัน",
  "Archive": "คลังข้อมูล",
  "Contact": "ติดต่อ",
  "Email": "อีเมล",
  "Personal developer portfolio": "พอร์ตโฟลิโอส่วนตัวของนักพัฒนา",
  "Website": "เว็บไซต์",
  "Mobile": "มือถือ",
  "Desktop": "เดสก์ท็อป",
  "Tools": "เครื่องมือ",

  // Home
  "Creating digital experiences with purpose and feeling.": "สร้างประสบการณ์|ดิจิทัลที่มีเป้าหมาย|และความรู้สึก",
  "I’m Metawee Maithong, a web and mobile developer who also designs the interfaces I build.": "Metawee Maithong นักพัฒนาเว็บและแอปมือถือ ที่ออกแบบหน้าจอของสิ่งที่สร้างด้วยตัวเอง",
  "View works": "ดูผลงาน",
  "About me": "เกี่ยวกับฉัน",
  "Each lit room opens a project.": "แตะห้องที่เปิดไฟเพื่อดูแต่ละโปรเจกต์",
  "I like the point where a design decision becomes working code. This portfolio collects seven academic projects made there, from a full-stack marketplace to a native iOS app.":
    "ฉันชอบจังหวะที่การตัดสินใจด้านดีไซน์กลายเป็นโค้ดที่ใช้งานได้จริง พอร์ตนี้รวมเจ็ดโปรเจกต์ระหว่างเรียนที่เกิดขึ้นตรงจุดนั้น ตั้งแต่ตลาดซื้อขายแบบ full-stack ไปจนถึงแอป iOS แบบ native",
  "Each project lists what I was responsible for, what the team shared, and where to see the source or the design.":
    "แต่ละโปรเจกต์บอกไว้ว่าฉันรับผิดชอบส่วนไหน ส่วนไหนทำร่วมกับทีม และดูซอร์สโค้ดหรืองานออกแบบได้ที่ไหน",
  "projects": "โปรเจกต์",
  "related courses": "รายวิชาที่เกี่ยวข้อง",
  "skills and tools": "ทักษะและเครื่องมือ",
  "years of study": "ปีการศึกษา",
  "Selected projects": "โปรเจกต์|คัดสรร",
  "See all seven projects": "ดูทั้งเจ็ดโปรเจกต์",
  "Technical expertise": "ความเชี่ยวชาญ|ด้านเทคนิค",
  "See where each skill was used": "ดูว่าแต่ละทักษะใช้ที่ไหน",
  "Design and code, by the same hand": "ออกแบบและเขียนโค้ด ด้วยมือเดียวกัน",
  "I’m interested in building digital experiences through thoughtful design and practical technology. In most of my projects I worked on both the interface design and the frontend.":
    "ฉันสนใจการสร้างประสบการณ์ดิจิทัลผ่านการออกแบบที่ใส่ใจและเทคโนโลยีที่ใช้ได้จริง โปรเจกต์ส่วนใหญ่ฉันทำทั้งการออกแบบหน้าจอและ frontend",
  "More about me": "รู้จักฉันเพิ่มเติม",
  "Looking for an intern or a junior developer?": "กำลังมองหา|นักศึกษาฝึกงาน หรือ|นักพัฒนาจูเนียร์|อยู่ไหม",
  "I’m looking for web, frontend and software development roles where I can keep learning by building.":
    "ฉันกำลังมองหางานด้านเว็บ frontend และการพัฒนาซอฟต์แวร์ ที่ได้เรียนรู้ต่อไปจากการลงมือสร้าง",
  "Contact me": "ติดต่อฉัน",
  "See my GitHub": "ดู GitHub ของฉัน",

  // Works
  "Seven projects from three years of study, across web, mobile and system design.": "เจ็ดโปรเจกต์จากสามปีของการเรียน ทั้งเว็บ แอปมือถือ และการออกแบบระบบ",
  "Featured works": "ผลงานเด่น",
  "Project archive": "คลังโปรเจกต์",
  "Category": "ประเภท",
  "Academic period": "ช่วงเวลาที่เรียน",
  "Main technologies": "เทคโนโลยีหลัก",
  "View project": "ดูโปรเจกต์",
  "Project type": "ลักษณะงาน",
  "Team": "ทีม",
  "Overview": "ภาพรวม",
  "Courses related to the projects, with grades": "รายวิชาที่เกี่ยวข้องกับโปรเจกต์ พร้อมเกรด",
  "My role": "หน้าที่ของฉัน",
  "Key features": "ฟีเจอร์หลัก",
  "AI features": "ฟีเจอร์ AI",
  "Marketplace": "ตลาดซื้อขาย",
  "Technology stack": "เทคโนโลยีที่ใช้",
  "Project gallery": "แกลเลอรี|โปรเจกต์",
  "Previous project": "โปรเจกต์ก่อนหน้า",
  "Next project": "โปรเจกต์ถัดไป",
  "Related coursework": "รายวิชา|ที่เกี่ยวข้อง",
  "Course code": "รหัสวิชา",
  "Academic course": "รายวิชา",
  "Project": "โปรเจกต์",
  "Course grade": "เกรดรายวิชา",
  "The grade belongs to the course. It is not a separate score for the project.": "เกรดนี้เป็นเกรดของรายวิชา ไม่ใช่คะแนนของโปรเจกต์โดยตรง",
  "View GitHub Repository": "ดู GitHub",
  "View Figma Design": "ดูงานออกแบบใน Figma",
  "View Canva Presentation": "ดูงานนำเสนอใน Canva",

  // Periods, types and teams
  "Year 1, Semester 2": "ปี 1 เทอม 2",
  "Year 1, Semester 3": "ปี 1 เทอม 3",
  "Year 2, Semester 1": "ปี 2 เทอม 1",
  "Year 2, Semester 2": "ปี 2 เทอม 2",
  "Year 2, Semester 3": "ปี 2 เทอม 3",
  "Year 3, Semester 1": "ปี 3 เทอม 1",
  "Web Application": "เว็บแอปพลิเคชัน",
  "Website + Mobile Application": "เว็บไซต์และแอปมือถือ",
  "Application": "แอปพลิเคชัน",
  "Mobile Application": "แอปมือถือ",
  "iOS Application": "แอป iOS",
  "WordPress Website": "เว็บไซต์ WordPress",
  "Primarily developed independently": "พัฒนาด้วยตัวเองเป็นหลัก",
  "Group project": "งานกลุ่ม",
  "Group of three people": "กลุ่มสามคน",

  // Roles
  "UX/UI Design": "ออกแบบ UX/UI",
  "UX/UI Design Support": "ช่วยออกแบบ UX/UI",
  "Frontend Development": "พัฒนา Frontend",
  "Backend Development": "พัฒนา Backend",
  "Database Design and Development": "ออกแบบและพัฒนาฐานข้อมูล",
  "API Integration": "เชื่อมต่อ API",
  "AI Feature Integration": "เชื่อมต่อฟีเจอร์ AI",
  "Website Frontend Development": "พัฒนา Frontend ของเว็บไซต์",
  "Mobile Application Development": "พัฒนาแอปมือถือ",
  "Interface Implementation": "สร้างหน้าจอจากงานออกแบบ",
  "Responsive Layout Implementation": "ทำเลย์เอาต์ให้รองรับทุกขนาดจอ",
  "Google Maps API Integration": "เชื่อมต่อ Google Maps API",
  "Login": "ระบบเข้าสู่ระบบ",
  "Filter Functionality": "ระบบตัวกรอง",
  "System Analysis": "วิเคราะห์ระบบ",
  "ERD Design": "ออกแบบ ERD",
  "Workflow Design": "ออกแบบ Workflow",
  "System Flow Design": "ออกแบบ System Flow",
  "Customer Data Collection": "เก็บข้อมูลลูกค้า",
  "Customer Data Analysis": "วิเคราะห์ข้อมูลลูกค้า",
  "Dashboard Design": "ออกแบบแดชบอร์ด",
  "Dashboard Presentation": "นำเสนอแดชบอร์ด",
  "Promotional Video Shooting": "ถ่ายวิดีโอโปรโมต",

  // Wonwan
  "Book Marketplace & Exchange Platform": "แพลตฟอร์มซื้อขายและแลกเปลี่ยนหนังสือ",
  "A Thai-style marketplace where people buy, sell and exchange books, with AI features that help them find the next one.":
    "ตลาดหนังสือสไตล์ไทยสำหรับซื้อ ขาย และแลกเปลี่ยนหนังสือ พร้อมฟีเจอร์ AI ที่ช่วยหาเล่มต่อไป",
  "Wonwan connects people who want to buy, sell or exchange books. It brings book discovery, marketplace interactions and transactions into one platform.":
    "Wonwan เชื่อมคนที่อยากซื้อ ขาย หรือแลกเปลี่ยนหนังสือเข้าด้วยกัน รวมการค้นหาหนังสือ การพูดคุยซื้อขาย และการทำรายการไว้ในแพลตฟอร์มเดียว",
  "I worked across the whole system: the interface, the PHP backend, the MySQL database and the integration with the Gemini API.":
    "ฉันทำงานครบทั้งระบบ ตั้งแต่หน้าจอ backend ด้วย PHP ฐานข้อมูล MySQL ไปจนถึงการเชื่อมต่อกับ Gemini API",
  "Buy and sell second-hand books": "ซื้อขายหนังสือมือสอง",
  "Book exchange": "แลกเปลี่ยนหนังสือ",
  "Book listings": "ลงประกาศหนังสือ",
  "User roles": "บทบาทผู้ใช้",
  "Chat": "แชต",
  "Payment-related workflows": "ขั้นตอนที่เกี่ยวกับการชำระเงิน",
  "Nearby book discovery": "ค้นหาหนังสือใกล้ตัว",
  "Administration": "ระบบผู้ดูแล",
  "These features integrate the Gemini API. The work is API integration, not custom model training.":
    "ฟีเจอร์เหล่านี้เชื่อมต่อกับ Gemini API เป็นงานเชื่อมต่อ API ไม่ใช่การเทรนโมเดลเอง",
  "An interactive conversation that lets a reader talk with a book.": "บทสนทนาโต้ตอบที่ให้ผู้อ่านได้คุยกับหนังสือ",
  "Finds books that suit how the reader feels right now.": "หาหนังสือที่เข้ากับความรู้สึกของผู้อ่านในตอนนี้",
  "Finds books from narrative preferences, such as pace, complexity and tone.": "หาหนังสือจากสไตล์การเล่าเรื่องที่ชอบ เช่น จังหวะ ความซับซ้อน และโทนเรื่อง",
  "Choosing an account type": "เลือกประเภทบัญชี",
  "Sign in": "เข้าสู่ระบบ",
  "Captured from the repository code running locally with an empty database.": "ถ่ายจากโค้ดใน repository ที่รันในเครื่อง โดยฐานข้อมูลยังว่างอยู่",

  // CHANEL
  "E-commerce Website & Mobile Application": "เว็บไซต์และแอปมือถือสำหรับอีคอมเมิร์ซ",
  "One brand, built twice: a responsive campaign website and a shopping app in React Native.":
    "แบรนด์เดียว สร้างสองแบบ เว็บไซต์แคมเปญที่รองรับทุกขนาดจอ และแอปช้อปปิ้งด้วย React Native",
  "This project covers the same fashion house on two platforms. The website is a responsive campaign front, and the mobile app takes a shopper from sign-in to checkout.":
    "โปรเจกต์นี้นำแบรนด์แฟชั่นเดียวกันมาทำบนสองแพลตฟอร์ม เว็บไซต์เป็นหน้าแคมเปญที่รองรับทุกขนาดจอ ส่วนแอปมือถือพาผู้ซื้อตั้งแต่เข้าสู่ระบบจนถึงชำระเงิน",
  "I primarily developed it myself, from the website through to the mobile application.": "ฉันพัฒนาด้วยตัวเองเป็นหลัก ตั้งแต่เว็บไซต์ไปจนถึงแอปมือถือ",
  "Homepage": "หน้าแรก",
  "Responsive design": "ดีไซน์ที่ปรับตามขนาดจอ",
  "Mobile and tablet layouts": "เลย์เอาต์สำหรับมือถือและแท็บเล็ต",
  "Hover interactions": "เอฟเฟกต์เมื่อชี้เมาส์",
  "Hamburger navigation": "เมนูแบบ Hamburger",
  "Mobile application": "แอปมือถือ",
  "Product listing": "รายการสินค้า",
  "Shopping cart": "ตะกร้าสินค้า",
  "Checkout": "ชำระเงิน",
  "Made for study and not affiliated with CHANEL. Sign-in and payment in the app are simulated.":
    "ทำขึ้นเพื่อการศึกษา ไม่มีส่วนเกี่ยวข้องกับ CHANEL การเข้าสู่ระบบและการชำระเงินในแอปเป็นการจำลอง",
  "Split-screen landing page": "หน้าแรกแบบแบ่งสองจอ",
  "Scroll-scaled image": "ภาพที่ขยายตามการเลื่อน",
  "Website on smaller screens": "เว็บไซต์บนจอขนาดเล็ก",
  "Tablet layout": "เลย์เอาต์แท็บเล็ต",
  "Mobile layout": "เลย์เอาต์มือถือ",
  "Welcome": "หน้าต้อนรับ",
  "Captured from the repository code. The app is shown in its web build with an empty cart.":
    "ถ่ายจากโค้ดใน repository แอปที่เห็นเป็นเวอร์ชันเว็บ และตะกร้ายังว่างอยู่",

  // SuperCare
  "Healthcare / Health Tracking Application": "แอปสุขภาพและการติดตามสุขภาพ",
  "A health application that counts calories and shows where to exercise nearby.": "แอปสุขภาพที่คำนวณแคลอรีและบอกสถานที่ออกกำลังกายใกล้ตัว",
  "SuperCare, also titled Calorie Calculator, combines calorie calculation with a map of nearby places to exercise.":
    "SuperCare หรืออีกชื่อว่า Calorie Calculator รวมการคำนวณแคลอรีเข้ากับแผนที่สถานที่ออกกำลังกายใกล้ตัว",
  "I designed the interface, built the frontend in Dart and integrated the Google Maps API.":
    "ฉันออกแบบหน้าจอ พัฒนา frontend ด้วย Dart และเชื่อมต่อ Google Maps API",
  "Calorie calculator": "คำนวณแคลอรี",
  "Google Maps integration": "เชื่อมต่อ Google Maps",
  "Nearby exercise location discovery": "ค้นหาสถานที่ออกกำลังกายใกล้ตัว",
  "Health-related interface": "หน้าจอด้านสุขภาพ",
  "Home": "หน้าแรก",
  "Activity": "กิจกรรม",
  "Workout schedule": "ตารางออกกำลังกาย",
  "Calendar": "ปฏิทิน",
  "Captured from the repository code as a guest, with no health data and sample chart values.":
    "ถ่ายจากโค้ดใน repository ในโหมดผู้เยี่ยมชม ไม่มีข้อมูลสุขภาพจริง และค่าในกราฟเป็นค่าตัวอย่าง",

  // SpendSense
  "Personal Finance / Income & Expense Tracker": "การเงินส่วนบุคคลและบันทึกรายรับรายจ่าย",
  "A mobile app for recording income and expenses, setting budgets and seeing where the money goes.":
    "แอปมือถือสำหรับบันทึกรายรับรายจ่าย ตั้งงบประมาณ และดูว่าเงินไปอยู่ที่ไหน",
  "SpendSense brings daily transactions, budgets and spending analytics into one mobile application.":
    "SpendSense รวมรายการประจำวัน งบประมาณ และการวิเคราะห์การใช้จ่ายไว้ในแอปเดียว",
  "I designed the interface and developed the frontend.": "ฉันออกแบบหน้าจอและพัฒนา frontend",
  "Node.js, Firebase and Google Cloud belong to the project as a whole. They were not part of my role.":
    "Node.js, Firebase และ Google Cloud เป็นส่วนของโปรเจกต์โดยรวม ไม่ได้อยู่ในหน้าที่ของฉัน",
  "Income tracking": "บันทึกรายรับ",
  "Expense tracking": "บันทึกรายจ่าย",
  "Dashboard and analytics": "แดชบอร์ดและการวิเคราะห์",
  "Budget management": "จัดการงบประมาณ",
  "Map integration": "เชื่อมต่อแผนที่",
  "Login and registration": "เข้าสู่ระบบและสมัครสมาชิก",
  "Record an expense": "บันทึกรายจ่าย",
  "Dashboard": "แดชบอร์ด",
  "Budget": "งบประมาณ",
  "Captured from the web build of the repository code with no account data.": "ถ่ายจากโค้ดใน repository ในเวอร์ชันเว็บ โดยไม่มีข้อมูลบัญชี",

  // SUT FindBack
  "Lost & Found Application": "แอปแจ้งของหายและตามหาของ",
  "An iOS app for reporting lost items and finding the ones that have turned up.": "แอป iOS สำหรับแจ้งของหายและตามหาของที่มีคนพบแล้ว",
  "SUT FindBack helps people report something they have lost and look through items that others have found.":
    "SUT FindBack ช่วยให้คนแจ้งของที่ทำหาย และไล่ดูของที่คนอื่นพบได้",
  "It was a group project. I supported the UX/UI design and worked on the frontend, including login and filtering.":
    "เป็นงานกลุ่ม ฉันช่วยออกแบบ UX/UI และทำ frontend รวมถึงระบบเข้าสู่ระบบและตัวกรอง",
  "Report lost items": "แจ้งของหาย",
  "Discover found items": "ค้นหาของที่มีคนพบ",
  "Filters": "ตัวกรอง",
  "Item locations on a map": "ตำแหน่งของบนแผนที่",
  "Chat with the person who posted": "แชตกับผู้โพสต์",
  "Notifications": "การแจ้งเตือน",
  "Admin dashboard": "แดชบอร์ดผู้ดูแล",
  "Launch": "เปิดแอป",
  "Found items": "ของที่มีคนพบ",
  "Item details": "รายละเอียดของ",
  "Location on the map": "ตำแหน่งบนแผนที่",
  "Captured from the team's demo video of the app. The interface is in Thai.": "ถ่ายจากวิดีโอเดโมแอปของทีม หน้าจอเป็นภาษาไทย",

  // Hotel & Activity Booking
  "Travel / Booking Website": "เว็บไซต์ท่องเที่ยวและการจอง",
  "A website concept for booking a stay and things to do at a tourist destination.": "คอนเซ็ปต์เว็บไซต์สำหรับจองที่พักและกิจกรรมในสถานที่ท่องเที่ยว",
  "This concept lets travellers book accommodation and activities in one place. The focus was system analysis and user interface design.":
    "คอนเซ็ปต์นี้ให้นักท่องเที่ยวจองที่พักและกิจกรรมได้ในที่เดียว โดยเน้นการวิเคราะห์ระบบและการออกแบบหน้าจอ",
  "I planned the system behind it, from the entity relationships to the workflow, and designed the interface.":
    "ฉันวางแผนระบบเบื้องหลัง ตั้งแต่ความสัมพันธ์ของข้อมูลไปจนถึง workflow และออกแบบหน้าจอ",
  "Concept scope": "ขอบเขตของคอนเซ็ปต์",
  "Accommodation booking": "จองที่พัก",
  "Activity booking": "จองกิจกรรม",
  "Restaurant table reservation": "จองโต๊ะร้านอาหาร",
  "Souvenir shop": "ร้านของที่ระลึก",
  "Rooms": "ห้องพัก",
  "Booking step 1, guest details": "ขั้นตอนการจองที่ 1 ข้อมูลผู้เข้าพัก",
  "Table reservation": "จองโต๊ะ",
  "Combo tickets": "บัตรคอมโบ",
  "Screens from the Canva design. This is a student concept for The Scenery Vintage Farm, not its official website. The interface is in Thai.":
    "ภาพหน้าจอจากงานออกแบบใน Canva เป็นคอนเซ็ปต์ของนักศึกษาสำหรับ The Scenery Vintage Farm ไม่ใช่เว็บไซต์ทางการ หน้าจอเป็นภาษาไทย",

  // Healthcare clinic
  "Healthcare / Business Website": "เว็บไซต์สุขภาพและธุรกิจ",
  "An early group project that joined a WordPress site with customer data, a dashboard and a promotional video.":
    "งานกลุ่มช่วงแรกที่รวมเว็บไซต์ WordPress เข้ากับข้อมูลลูกค้า แดชบอร์ด และวิดีโอโปรโมต",
  "A team of three built a WordPress website for a healthcare and aesthetic clinic.": "ทีมสามคนสร้างเว็บไซต์ WordPress ให้คลินิกสุขภาพและความงาม",
  "The work went beyond the site. We collected customer information through Google Forms, analysed it, designed a dashboard and produced a promotional video.":
    "งานนี้ไปไกลกว่าตัวเว็บไซต์ เราเก็บข้อมูลลูกค้าผ่าน Google Forms นำมาวิเคราะห์ ออกแบบแดชบอร์ด และทำวิดีโอโปรโมต",
  "Project scope": "ขอบเขตของโปรเจกต์",
  "Clinic website": "เว็บไซต์คลินิก",
  "Customer data collection and analysis": "เก็บและวิเคราะห์ข้อมูลลูกค้า",
  "Promotional video": "วิดีโอโปรโมต",
  "Services and channels": "บริการและช่องทาง",
  "Skin treatments": "การดูแลผิว",
  "Customer satisfaction": "ความพึงพอใจของลูกค้า",
  "Selected pages from the nine-page dashboard designed in Canva, from a survey of 100 customers. The dashboard is in Thai.":
    "บางหน้าจากแดชบอร์ดเก้าหน้าที่ออกแบบใน Canva จากแบบสำรวจลูกค้า 100 คน แดชบอร์ดเป็นภาษาไทย",

  // Expertise
  "No percentages. Each skill says how I have used it, and links to the project where that is confirmed.":
    "ไม่มีตัวเลขเปอร์เซ็นต์ แต่ละทักษะบอกว่าเคยใช้อย่างไร พร้อมลิงก์ไปยังโปรเจกต์ที่ใช้จริง",
  "Mobile Development": "พัฒนาแอปมือถือ",
  "Database & Backend Services": "ฐานข้อมูลและบริการ Backend",
  "Programming Languages": "ภาษาโปรแกรม",
  "AI & API Integration": "เชื่อมต่อ AI และ API",
  "UI/UX Design": "ออกแบบ UI/UX",
  "Development Tools": "เครื่องมือพัฒนา",
  "Responsive pages and interfaces for the web.": "หน้าเว็บและหน้าจอที่ปรับตามขนาดจอ",
  "Cross-platform and native iOS applications.": "แอปแบบข้ามแพลตฟอร์มและแอป iOS แบบ native",
  "Server-side logic behind a working application.": "ระบบฝั่งเซิร์ฟเวอร์ที่อยู่เบื้องหลังแอปที่ใช้งานได้",
  "A relational database, and platforms that provide data and backend services.": "ฐานข้อมูลเชิงสัมพันธ์ และแพลตฟอร์มที่ให้บริการข้อมูลและ backend",
  "Foundations studied outside the main project work.": "พื้นฐานที่เรียนนอกเหนือจากงานโปรเจกต์หลัก",
  "Connecting ready-made services to features people can use.": "เชื่อมบริการสำเร็จรูปเข้ากับฟีเจอร์ที่คนใช้งานได้",
  "Interfaces, flows and presentations planned before code.": "วางแผนหน้าจอ ลำดับการใช้งาน และงานนำเสนอก่อนเขียนโค้ด",
  "Version control and shared repositories.": "ควบคุมเวอร์ชันและทำงานบน repository ร่วมกัน",
  "Used in Projects": "ใช้ในโปรเจกต์",
  "Project Experience": "มีประสบการณ์จากโปรเจกต์",
  "Fundamentals": "ระดับพื้นฐาน",
  "Relational database": "ฐานข้อมูลเชิงสัมพันธ์",
  "Backend-as-a-Service": "Backend-as-a-Service",
  "Part of the project stack. My role there was UX/UI and frontend.": "เป็นส่วนหนึ่งของเทคโนโลยีในโปรเจกต์ หน้าที่ของฉันคือ UX/UI และ frontend",
  "Course grade A.": "ได้เกรด A ในรายวิชา",
  "API integration. No custom model was trained.": "เป็นการเชื่อมต่อ API ไม่ได้เทรนโมเดลเอง",
  "Java and C++ also appear in the SuperCare repository. They are listed as repository exposure, not as personal development experience.":
    "ใน repository ของ SuperCare มี Java และ C++ อยู่ด้วย ระบุไว้ในฐานะภาษาที่พบใน repository ไม่ใช่ประสบการณ์พัฒนาของฉันเอง",

  // About
  "I design interfaces, then build them.": "ฉันออกแบบหน้าจอ แล้วลงมือสร้าง|ให้ใช้งานได้จริง",
  "I’m Metawee Maithong, a developer interested in building digital experiences through thoughtful design and practical technology.":
    "Metawee Maithong นักพัฒนาที่สนใจสร้างประสบการณ์ดิจิทัลผ่านการออกแบบที่ใส่ใจและเทคโนโลยีที่ใช้ได้จริง",
  "Developer profile": "โปรไฟล์|นักพัฒนา",
  "My work sits between interface design and software development. In most of my projects I handled both the UX/UI and the frontend, so the person drawing the screen was also the person who had to make it work.":
    "งานของฉันอยู่ระหว่างการออกแบบหน้าจอกับการพัฒนาซอฟต์แวร์ โปรเจกต์ส่วนใหญ่ฉันดูแลทั้ง UX/UI และ frontend คนที่วาดหน้าจอจึงเป็นคนเดียวกับที่ต้องทำให้มันใช้งานได้",
  "Two of those projects, Wonwan and CHANEL, I primarily developed on my own. Others were built in groups, and their pages say which parts were mine.":
    "สองโปรเจกต์ คือ Wonwan และ CHANEL ฉันพัฒนาด้วยตัวเองเป็นหลัก ส่วนโปรเจกต์อื่นมีที่ทำเป็นกลุ่ม และในหน้าของโปรเจกต์บอกไว้ว่าส่วนไหนเป็นของฉัน",
  "Technical background": "พื้นฐาน|ด้านเทคนิค",
  "Frontend.": "Frontend",
  "I build pages with HTML, CSS and JavaScript, including responsive layouts for desktop, tablet and phone.":
    "ฉันสร้างหน้าเว็บด้วย HTML, CSS และ JavaScript รวมถึงเลย์เอาต์ที่รองรับเดสก์ท็อป แท็บเล็ต และมือถือ",
  "Mobile.": "มือถือ",
  "I have worked with React Native and Expo, with Dart, and with Swift and SwiftUI across four projects.":
    "ฉันเคยทำงานกับ React Native และ Expo, Dart, รวมถึง Swift และ SwiftUI ในสี่โปรเจกต์",
  "Backend and data.": "Backend และข้อมูล",
  "is where I went furthest beyond the interface. I wrote its PHP backend, designed its MySQL database and integrated the Gemini API. I have also used Firebase and Supabase in projects.":
    "คือโปรเจกต์ที่ฉันได้ไปไกลกว่าหน้าจอมากที่สุด ฉันเขียน backend ด้วย PHP ออกแบบฐานข้อมูล MySQL และเชื่อมต่อ Gemini API นอกจากนี้ยังเคยใช้ Firebase และ Supabase ในโปรเจกต์",
  "Design approach": "แนวทาง|การออกแบบ",
  "Design is part of nearly every project here, from system flows and ERDs planned ahead of a build to interface files that sit beside the code. I work in Figma and Canva.":
    "งานออกแบบอยู่ในเกือบทุกโปรเจกต์ที่นี่ ตั้งแต่ system flow และ ERD ที่วางไว้ก่อนลงมือสร้าง ไปจนถึงไฟล์หน้าจอที่อยู่คู่กับโค้ด ฉันใช้ Figma และ Canva",
  "I’m drawn to interfaces with a point of view. This site is one: a hotel at blue hour, with a light on for every project.":
    "ฉันชอบหน้าจอที่มีมุมมองเป็นของตัวเอง เว็บนี้ก็เช่นกัน เป็นโรงแรมยามค่ำที่เปิดไฟไว้หนึ่งห้องต่อหนึ่งโปรเจกต์",
  "Development interests": "สิ่งที่สนใจ|พัฒนา",
  "My projects keep returning to three things: frontend development, mobile applications, and features that connect an interface to an outside service, such as a map or a language model.":
    "โปรเจกต์ของฉันวนกลับมาที่สามเรื่องเสมอ คือการพัฒนา frontend แอปมือถือ และฟีเจอร์ที่เชื่อมหน้าจอเข้ากับบริการภายนอก เช่น แผนที่หรือโมเดลภาษา",
  "Tools and technologies": "เครื่องมือ|และเทคโนโลยี",
  "Academic background": "ข้อมูล|การศึกษา",
  "Credits earned": "หน่วยกิตสะสม",
  "Eight courses connect to the seven projects. Grades belong to the course, not to the project, and GPAX covers the whole transcript.":
    "แปดรายวิชาเชื่อมโยงกับเจ็ดโปรเจกต์ เกรดเป็นของรายวิชา ไม่ใช่ของโปรเจกต์ และ GPAX คิดจากทุกวิชาในใบแสดงผลการเรียน",

  // Archive
  "Digital archive": "คลังข้อมูล|ดิจิทัล",
  "Notes from the work, and the source material behind every project.": "บันทึกจากการทำงาน และข้อมูลต้นทางเบื้องหลังแต่ละโปรเจกต์",
  "Development notes": "บันทึก|การพัฒนา",
  "Project references": "แหล่งข้อมูล|ของโปรเจกต์",
  "From one file to components": "จากไฟล์เดียวสู่คอมโพเนนต์",
  "The CHANEL website keeps its markup in hardcoded HTML pages. The mobile app that followed is split into reusable components, shares cart and favourites through React Context, and uses file-based routing.":
    "เว็บไซต์ CHANEL เขียนเนื้อหาไว้ในหน้า HTML โดยตรง ส่วนแอปมือถือที่ทำต่อมาแบ่งเป็นคอมโพเนนต์ที่ใช้ซ้ำได้ แชร์ข้อมูลตะกร้าและรายการโปรดผ่าน React Context และใช้ file-based routing",
  "An image that grows as you scroll": "ภาพที่ขยายขึ้นเมื่อเลื่อนหน้าจอ",
  "Each image section on the CHANEL website is taller than the screen, with a sticky frame inside it. JavaScript measures how far the section has moved and scales the image from 85% to full size.":
    "ส่วนภาพแต่ละส่วนในเว็บไซต์ CHANEL สูงกว่าหน้าจอ และมีกรอบแบบ sticky อยู่ข้างใน JavaScript วัดว่าส่วนนั้นเลื่อนไปแค่ไหน แล้วขยายภาพจาก 85% จนเต็มขนาด",
  "Keeping the model behind the server": "เก็บโมเดลไว้หลังเซิร์ฟเวอร์",
  "Wonwan never calls Gemini from the browser. PHP handlers build the prompt, send the request and pass the answer back to the page, so the API key stays on the server.":
    "Wonwan ไม่เรียก Gemini จากเบราว์เซอร์โดยตรง PHP เป็นตัวสร้าง prompt ส่งคำขอ และส่งคำตอบกลับมาที่หน้าเว็บ API key จึงอยู่บนเซิร์ฟเวอร์เท่านั้น",

  // Contact
  "I’m looking for web application internships and junior roles in web, frontend or software development.":
    "ฉันกำลังมองหาที่ฝึกงานด้านเว็บแอปพลิเคชัน และตำแหน่งจูเนียร์ด้านเว็บ frontend หรือการพัฒนาซอฟต์แวร์",
  "Name": "ชื่อ",
  "Address to be added": "จะเพิ่มอีเมลภายหลัง",
  "Resume": "เรซูเม่",
  "Download resume": "ดาวน์โหลดเรซูเม่",

  // Not found
  "This room is dark.": "ห้องนี้ปิดไฟอยู่",
  "There is no page at this address.": "ไม่มีหน้าเว็บตามที่อยู่นี้",
  "Go to the homepage": "กลับหน้าแรก",
};

export function thai(text: string): string {
  const found = th[text];
  if (!found) throw new Error(`No Thai text in src/data/th.ts for: ${text}`);
  return found;
}
