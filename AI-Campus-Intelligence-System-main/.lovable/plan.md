

# AI Campus Intelligence System

## Overview
An AI-powered decision intelligence platform for colleges that analyzes student performance, predicts placement probability, performs resume analysis, identifies skill gaps, and visualizes hiring trends — all through a polished admin dashboard.

---

## Module 1: Student Performance Analyzer
- Input form for CGPA, Attendance, Project Score, Coding Rating, Internship Count
- Classification algorithm that categorizes students as **High / Medium / Low** performers
- Results displayed with visual indicators and breakdown of contributing factors
- Batch analysis view showing all students with their performance categories

## Module 2: Placement Probability Predictor
- Input form for CGPA, Skills Score, Certifications, Internship Experience, Aptitude Score
- Weighted scoring algorithm that outputs placement probability as a percentage
- Comparison display showing how different factors contribute to the prediction
- Historical prediction tracking stored in the database

## Module 3: Resume Intelligence Engine
- PDF resume upload with client-side text extraction
- Skill detection, project identification, certification recognition, and experience parsing
- Resume score out of 100 with breakdown by section
- Missing section identification and improvement suggestions displayed in a clear report

## Module 4: Skill Gap Analyzer
- Compare student's skills against market-required skills per domain (AI/ML, Web Dev, Cloud, Cybersecurity)
- Visual match percentage with missing skills highlighted
- Recommended learning roadmap with suggested resources for each gap
- Domain-specific skill requirement profiles

## Module 5: Company/Domain Trend Analyzer
- Simulated hiring demand data across domains (AI, Web, Cloud, Cybersecurity)
- Interactive charts showing trending domains, salary ranges, and demand over time
- Company-wise hiring pattern visualization
- Department-wise placement comparison charts

## Module 6: Admin Analytics Dashboard
- Overview page with key metrics (total students, placement rate, avg CGPA, at-risk count)
- Placement prediction form integrated into the dashboard
- Resume upload and analysis section
- Department-wise placement comparison charts
- **Risk student detection** — flagging students below thresholds with visual alerts
- Filter and search capabilities across all data

## Database & Backend
- **Supabase Cloud** for database (students, predictions, resumes, skills, trends tables)
- **Authentication** for admin login
- Edge functions for any server-side processing
- Row-level security for data protection

## Design & UX
- Clean, professional dashboard layout with sidebar navigation
- Dark/light mode toggle
- Responsive design for desktop and tablet
- Card-based layouts with clear data visualization
- Color-coded status indicators throughout

