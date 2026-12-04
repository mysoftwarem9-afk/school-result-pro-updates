SCHOOL RESULT PRO V0.4.0 — AUTO UPDATE READY SOURCE

এই সংস্করণে কী যোগ হয়েছে
• Electron Auto Update integration (electron-updater)।
• Header-এ Check for Updates, Download Update, Restart & Install controls।
• নতুন সংস্করণ পাওয়া গেলে ডাউনলোড ও ইনস্টল করা যাবে।
• Installed NSIS build-এর জন্য updater; Portable EXE আর build target নয়।
• Subject Name field-এ text input, keyboard focus এবং Enter দিয়ে Add Subject করার সুবিধা যোগ করা হয়েছে।
• App বন্ধের আগে localStorage থেকে সঠিক key দিয়ে data flush করার ভুল সংশোধন করা হয়েছে।

খুব গুরুত্বপূর্ণ: এই ZIP নিজে থেকে ইতিমধ্যে ইনস্টল করা V0.3 EXE-কে বদলাতে পারবে না। Updater-সহ V0.4.0 একবার Windows-এ Build করে Install করতে হবে। এরপরের সংস্করণে নতুন ZIP/Build লাগবে না—আপডেট সার্ভারে release file প্রকাশ করা থাকলে App থেকেই Update হবে।

AUTO UPDATE চালু করার জন্য এখনো একটি স্থায়ী HTTPS update hosting URL দরকার।
1. update-config.json-এ feedUrl-এর YOUR-UPDATE-SERVER অংশটি নিজের HTTPS update folder URL দিয়ে বদলাতে হবে।
2. package.json-এর build.publish.url-এ একই URL দিতে হবে।
3. নতুন version build করে installer, .blockmap এবং latest.yml ওই URL-এ upload করতে হবে।
4. পরের release-এ package.json version বাড়াতে হবে এবং একই update folder-এ নতুন release files দিতে হবে।

এই project-এ এখনো আসল hosting URL বসানো হয়নি; তাই Update UI প্রস্তুত, কিন্তু remote update check সক্রিয় নয়। Hosting URL ছাড়া বাস্তবে update download সম্ভব নয়।

Build (প্রথমবার/একবারের bootstrap)
• Windows 10/11 64-bit-এ Node.js LTS install করুন।
• ZIP Extract করুন।
• BUILD_WINDOWS.bat চালান।
• dist folder-এর Setup EXE install করুন।
• Internet প্রথমবার dependency download এবং update release-এর জন্য প্রয়োজন।

DATA SAFETY
• Database userData folder-এ app থেকে আলাদা থাকে।
• Atomic autosave এবং rolling local backups আছে।
• Update করার আগে backup নেওয়া উত্তম।
• Uninstall করার সময় user data remove করবেন না।
• আলাদা USB/Drive-এ JSON backup রাখুন।

TEST STATUS
• main.js এবং preload.js Node syntax check করা হয়েছে।
• package.json parse check করা হয়েছে।
• এই পরিবেশে Windows EXE compile বা real Windows updater test করা হয়নি।
• Subject input issue-এর UI patch যুক্ত; আপনার Windows machine-এ পরীক্ষা প্রয়োজন।


V0.5.0 CHANGELOG
- Subject Report Excel columns now place each Unit Total immediately after its Written and Project marks.
- Subject Report Excel uses merged group headers for First Unit, Second Unit and Test Examination.
- Marks Entry screen is unchanged.
- App close no longer runs JavaScript against a closing/destroyed window; autosave is already performed on each edit.
- Automatic update hosting is NOT configured yet. Set update-config.json feedUrl and package.json publish URL to a real HTTPS release folder before distributing updates.


V0.5.1 MARKS VALIDATION FIX:
- Blank marks are accepted and saved as blank (displayed as AB).
- A is accepted as Absent.
- Only invalid text or marks outside the component maximum are rejected.
- Invalid cells are highlighted red; existing subject marks are not changed until validation passes.


V0.5.3 VIDEO-BASED MARKS ENTRY FIX:
- Marks entry accepts AB typed directly as an absent mark, in addition to A and blank.
- AB is normalized and stored as A; totals/status continue to display AB in red.
- Placeholder updated to Mark / A / AB.
- Existing student, subject, exam and marks data structure is unchanged.
