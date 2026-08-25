Standardized UI Prompts & Navigation Flow for EduCorp Mobile App (6 Screens)

Design System Rules (Global):

Device Viewport: Strict iPhone 14 Pro ($393 \times 852\text{px}$). Do NOT stretch vertically.

Color Palette: Primary Blue (#0052CC), Pure White background (#FFFFFF), Soft Gray borders (#E2E8F0), Dark Navy text (#0A192F), Accent Green (#10B981).

Typography: SF Pro Display / Inter.

Card Specs: 12px rounded corners, subtle outline/shadow.

Bottom Navigation: Fixed bottom navigation bar with 5 icons (Home, Courses, Progress, Stats, Profile) on Screens 2–6. Active icon in Primary Blue (#0052CC), inactive icons in Gray (#64748B).

Inter-Screen Navigation & Interaction Rules (Figma Prototype Map)

[Screen 1: Login]
   └── Primary "Login" / "Login with Microsoft" Click ➔ [Screen 2: Home]

[Bottom Navigation Bar Flow - Available on Screens 2 to 6]:
   ├── Tab 1: Home     ➔ Navigates to [Screen 2: Home Screen]
   ├── Tab 2: Courses  ➔ Navigates to [Screen 3: Courses Screen]
   ├── Tab 3: Progress ➔ Navigates to [Screen 4: Progress Screen]
   ├── Tab 4: Stats    ➔ Navigates to [Screen 5: Analytics/Stats Screen]
   └── Tab 5: Profile  ➔ Navigates to [Screen 6: Profile Screen]


Screen 1: Login Screen (Trang Đăng Nhập)

Role: Senior Mobile UI/UX Designer.
Task: Create a standardized Login Screen for "EduCorp" (EduElevate) matching the design system of the reference app in image_c462fd.jpg.
Device Constraint: Strict iPhone 14 Pro viewport (393 x 852px). Fixed height, do NOT extend vertical frame.

Layout & Elements:
1. Status Bar & Dynamic Island at top.
2. App Branding Header: Clean corporate logo icon, Title "EduElevate", Subtitle "Corporate Learning Platform".
3. Login Form Container:
   - Input Field 1: Label "EMPLOYEE EMAIL", Placeholder "name@company.com" with a subtle mail icon.
   - Input Field 2: Label "PASSWORD", Placeholder "••••••••" with lock icon, and "Forgot?" text link on the right.
   - Primary Action Button: Full-width solid blue (#0052CC) button with text "Login →".
4. Divider: Center text "OR USE SSO" with thin horizontal gray lines on both sides.
5. Secondary SSO Button: Outline button with Microsoft logo and text "Login with Microsoft".
6. Footer Link: Centered small caption text "Need help? Contact IT Support.".
7. Interactive Navigation Target: Clicking "Login" button triggers slide-left transition to Screen 2 (Home Screen).


Screen 2: Home Screen (Trang Chủ)

Role: Senior Mobile UI/UX Designer.
Task: Create a standardized Home Screen for "EduCorp" matching the design system of the Login screen in image_c462fd.jpg.
Device Constraint: Strict iPhone 14 Pro viewport (393 x 852px). Fixed height, do NOT extend vertical frame.

Layout & Elements:
1. Status Bar & Dynamic Island at top.
2. Top Header: User avatar on left, "EduElevate" branding, notification bell icon on right.
3. Greeting & Search: "Good morning, Alex.", Search Input Bar with placeholder "Search courses, topics, or skills...".
4. Category Chips Row: Horizontal pills ("All", "Soft Skills", "Professional", "Safety") with "All" selected in primary blue.
5. Section "Continue Learning": Card showing "Strategic Management in Modern Enterprise" with a progress bar at 65% and "Resume" button.
6. Section "Recommended for You": Show 1 primary course card ("Effective Team Management") and partially cut off the top edge of a 2nd card at the viewport bottom edge to signal scrolling.
7. Bottom Navigation: 5-icon bar (Home active in primary blue, Courses, Progress, Stats, Profile).
8. Interactive Navigation Target: Tapping Bottom Nav items routes to respective Screens 2–6.


Screen 3: Courses Screen (Khóa Học)

Role: Senior Mobile UI/UX Designer.
Task: Create a standardized Courses Screen for "EduCorp" matching the design system of the Login screen in image_c462fd.jpg.
Device Constraint: Strict iPhone 14 Pro viewport (393 x 852px). Fixed height, do NOT extend vertical frame.

Layout & Elements:
1. Status Bar & Dynamic Island at top.
2. Top Header: User avatar on left, "EduElevate" logo with search icon on right.
3. Category Filter Tabs: Horizontal pills ("All", "Soft Skills", "Professional", "Safety").
4. Featured Course Banner: Full-width card for "Cybersecurity Basics", banner image background, tag "FEATURED", blue "Start Course" button.
5. Section "My Courses": Section header "My Courses". Show 1 course card ("Secure Coding Practices in Java") with 35% progress bar and blue "Resume Course" button.
6. Bottom Navigation: 5-icon bar (Home, Courses active in primary blue, Progress, Stats, Profile).
7. Interactive Navigation Target: Tapping Bottom Nav items routes to respective Screens 2–6.


Screen 4: Progress Screen (Tiến Độ)

Role: Senior Mobile UI/UX Designer.
Task: Create a standardized Progress Screen for "EduCorp" matching the design system of the Login screen in image_c462fd.jpg.
Device Constraint: Strict iPhone 14 Pro viewport (393 x 852px). Fixed height, do NOT extend vertical frame.

Layout & Elements:
1. Status Bar & Dynamic Island at top.
2. Top Header: Title "Your Progress", subtitle "Track your professional development journey."
3. Hero Stat Card: Solid primary blue background (#0052CC), large white text "42h 15m" for TOTAL LEARNING TIME, green pill "+12% this month".
4. Metrics Grid (2 Columns): 
   - Card 1: "14 Completed Courses" with a check icon.
   - Card 2: "8 Certificates Earned" with a badge icon.
5. Section "Current Courses": Show 1 course item card ("Executive Communication...") with expiration tag "Expires in 3 days".
6. Bottom Navigation: 5-icon bar (Home, Courses, Progress active in primary blue, Stats, Profile).
7. Interactive Navigation Target: Tapping Bottom Nav items routes to respective Screens 2–6.


Screen 5: Stats / Analytics Screen (Thống Kê)

Role: Senior Mobile UI/UX Designer.
Task: Create a standardized Analytics/Stats Screen for "EduCorp" matching the design system of the Login screen in image_c462fd.jpg.
Device Constraint: Strict iPhone 14 Pro viewport (393 x 852px). Fixed height, do NOT extend vertical frame.

Layout & Elements:
1. Status Bar & Dynamic Island at top.
2. Top Header: Title "Analytics", subtitle "Track your professional development journey."
3. Segmented Control Tabs: "Personal" (active blue pill), "Department", "Company".
4. Stat Cards:
   - "Learning Hours: 142h" with "+12% vs last month" green pill badge.
   - "Certifications: 6" with "Top 5% Employees" blue pill badge.
5. Section "Weekly Progress": Clean blue bar chart showing hours spent per day (Mon-Sun).
6. Bottom Navigation: 5-icon bar (Home, Courses, Progress, Stats active in primary blue, Profile).
7. Interactive Navigation Target: Tapping Bottom Nav items routes to respective Screens 2–6.


Screen 6: Profile Screen (Hồ Sơ)

Role: Senior Mobile UI/UX Designer.
Task: Create a standardized Profile Screen for "EduCorp" matching the design system of the Login screen in image_c462fd.jpg.
Device Constraint: Strict iPhone 14 Pro viewport (393 x 852px). Fixed height, do NOT extend vertical frame.

Layout & Elements:
1. Status Bar & Dynamic Island at top.
2. Top Header: "EduElevate" logo with a gear/settings icon on the right.
3. Profile Header Card: Circular avatar picture, user name "Alex Johnson", title "Senior Analyst", light blue tag "OPERATIONS".
4. Stats Grid (2 Columns):
   - Box 1: Graduation cap icon, "24 Courses Completed".
   - Box 2: Star icon, "1,250 Points Earned".
5. Section "Professional Skills": Tag list (React.js, TypeScript, UI/UX Design, Agile).
6. Action Button: Primary solid blue button "Edit Profile".
7. Bottom Navigation: 5-icon bar (Home, Courses, Progress, Stats, Profile active in primary blue).
8. Interactive Navigation Target: Tapping Bottom Nav items routes to respective Screens 2–6.



Đã cập nhật đầy đủ file prompt gồm:
1. **Sơ đồ luồng điều hướng (Navigation Map):** Định nghĩa liên kết giữa nút Login và 5 tab thanh điều hướng (Bottom Nav).
2. **Đủ 6 Màn hình độc lập (Screens 1 - 6):** Khôi phục lại **Screen 1: Login Screen** cùng 5 màn còn lại, giữ nguyên đúng cấu trúc prompt chuẩn cho AI/Figma.
