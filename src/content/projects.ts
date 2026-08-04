export type ProjectData = {
  title: string;
  shortDescription: string;
  description: string;
  tech: string[];
  time: string;
};

export const projects: ProjectData[] = [
  {
    title: '99.co (Android & iOS)',
    shortDescription: 'Native Android and iOS applications for property marketplace in Singapore.',
    description: `
Cobroke agent : feature to help agents to cobroke other agents' listed properties
Featured agent : feature to help agents to showcase their profile in certain area
Unlink Auto-Import : feature to help agents to unlink their auto-imported properties from automated sync
    `.trim(),
    time: '2024 - now',
    tech: ['Android', 'GitHub', 'Java', 'iOS', 'Kotlin', 'Swift'],
  },
  {
    title: 'Mangkunegaran (React-Native, iOS, Android)',
    shortDescription: 'A mobile application for Mangkunegaran Palace to showcase their collection and history.',
    description: `
Launched MVP in 3 months time
Detox end-to-end tests
    `.trim(),
    time: '2024',
    tech: ['Android', 'Azure DevOps', 'Detox', 'Expo', 'iOS', 'React-Native', 'TypeScript'],
  },
  {
    title: 'Merdeka Mengajar (NextJS, Playwright)',
    shortDescription: 'A Progressive-Web-App to help teachers all accross Indonesia, providing upskilling courses, teaching materials, community, etc. Based on NextJS.',
    description: 'I was promoted in the early 2023 to a Full-stack Engineer position and tasked to help on the web platform. I am currently working on user event tracking, bugfixing, and end-to-end tests.',
    time: '2023 - 2024',
    tech: ['NextJS', 'Gitlab', 'JIRA', 'TypeScript', 'ReactJS', 'Playwright', 'Tailwind CSS'],
  },
  {
    title: 'Merdeka Mengajar (Android)',
    shortDescription: 'A native Android application on Android to help teachers all accross Indonesia, providing upskilling courses, teaching materials, communities, etc. Based on Kotlin, Jetpack Compose, and Jetpack Compose Navigation.',
    description: `
Currently working on its core products :
Home : homepage dedicated to many of Merdeka Mengajar products
Ide Praktik : examples of teaching approaches and tools
Untuk Anda : curated articles, videos, documents
Pencarian : global search for teaching materials with over 7000 available content
Profil : profile page for teachers to showcase their achieved certificates, self-pace learning, and portofolios
In-app browser : a wrapper inside our app specifically engineered to support our PWA platforms with JavaScript bridge interface
    `.trim(),
    time: '2022 - 2024',
    tech: ['Android', 'Dagger 2', 'Gitlab', 'JIRA', 'JUnit 4', 'JUnit 5', 'Android LiveData', 'Robolectric', 'Kotlin', 'Kotlin Coroutine', 'ViewModel', 'Jetpack Compose', 'Jetpack Compose Navigation', 'Ktor', 'Firebase A/B Testing', 'Firebase Authentication', 'Firebase Remote Config', 'Firebase Crashlytics', 'WebView'],
  },
  {
    title: 'Monika',
    shortDescription: 'An open-source software initiative by Hyperjump Technology. Monika is a command-line interface application based on NodeJS to monitor internet service health.',
    description: 'Currently contributing as one of its maintainers.',
    time: '2022 - Now',
    tech: ['NodeJS', 'Oclif', 'TypeScript', 'GitHub', 'Tailwind CSS'],
  },
  {
    title: 'Lyfe Pintar',
    shortDescription: 'A web app to create online resume, job listing, and job application.',
    description: `
Launched MVP in 3 months time
Backoffice report with Looker Studio
Search job listing with Algolia Search
    `.trim(),
    time: '2023',
    tech: ['Azure DevOps Repository', 'Azure DevOps Repository', 'Azure DevOps Boards', 'Algolia Search', 'ReactJS', 'TypeScript', 'Firebase Authentication', 'Firebase Cloud Storage', 'Firebase Cloud Firestore', 'Firebase Hosting', 'Firebase Emulator', 'Firebase Remote Config', 'AirTable', 'Google Analytics', 'Google BigQuery', 'Google Looker Studio', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Credikini',
    shortDescription: 'A Buy-Now-Pay-Later MVP native android application.',
    description: `
Created MVP from scratch in 3 months with features below :
Registration, login, logout
KYC form
Transactions
    `.trim(),
    time: '2021',
    tech: ['Android', 'Kotlin', 'AndroidX Navigation', 'LiveData', 'Android ViewModel', 'AndroidX CameraX'],
  },
  {
    title: 'Aruna Heroes',
    shortDescription: 'A native android application working as a client for Odoo ERP.',
    description: `
Launched MVP from scratch in 3 months (offline-first application, unit tests, continous integration, app authentication, purchase order, manage contacts)
Offline-first app engineered using Android Work Manager and Android Room Database
Led and grew team from 2 android engineers to 4 android engineers
Enforced team culture to maintain continous integration, unit tests, and code review
    `.trim(),
    time: '2020 - 2021',
    tech: ['Android', 'Kotlin', 'AndroidX Navigation', 'Android LiveData', 'Android ViewModel', 'Android Room Database', 'Android Work Manager', 'Retrofit', 'JIRA', 'Gitlab', 'Gitlab Pipeline', 'Moshi JSON parser'],
  },
  {
    title: 'Cakap Android',
    shortDescription: 'A native android application on Android to schedule and learn new language in video call and chat.',
    description: `
Migrated Java codebase to full Kotlin
Worked closely with Vietnamese team in English
Created full-featured chat with Qiscus SDK
Created full-featured payment with Midtrans SDK
Led and grew team from 2 android engineers to 4 android engineers
Managed android engineers' workload
    `.trim(),
    time: '2018 - 2020',
    tech: ['Android', 'Kotlin', 'Android LiveData', 'Android ViewModel', 'Retrofit', 'RxJava 2', 'JIRA', 'Gitlab', 'Gson JSON parser', 'Agora Video Call SDK', 'Qiscus Chat SDK'],
  },
];
