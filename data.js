// SIRF YE FILE EDIT KARNI HAI. Photo badalne ke liye nayi image ko photo.jpg naam se upload karo.
const DATA = {
  name: "Prathmesh Andhale",
  role: "Aspiring Data Analyst",
  tagline: "Computer Engineering student at Xavier Institute of Engineering. I clean messy data and turn it into dashboards that answer questions fast.",
  photo: "photo.jpg",
  linkedin: "https://www.linkedin.com/in/prathmesh-andhale",
  github: "https://github.com/SPARK6661",
  email: "",   // email daaloge to button apne aap dikhega
  resume: "",  // resume.pdf upload karke yahan "resume.pdf" likho
  skills: ["SQL (MySQL)", "Excel", "Power BI", "Tableau", "Python", "Pandas", "Matplotlib", "Seaborn"],
  // image: dashboard screenshot ka file naam. link: us project ka URL.
  projects: [
    { title: "Data Professional Survey", tool: "Power BI", image: "", link: "",
      text: "Interactive dashboard on salary by job role, respondents by country, favourite programming languages and work-life balance. Biggest lesson: data modelling matters as much as visuals." },
    { title: "House Sales Dashboard", tool: "Tableau", image: "", link: "",
      text: "Average price by bedroom count, ZIP code map, revenue trend over time, with filters, calculated fields and tooltips." },
    { title: "Bike Sales Analysis", tool: "Excel", image: "", link: "",
      text: "Cleaned 1,000+ records, then built a pivot dashboard with slicers for marital status, region and education to explore who buys bikes." },
    { title: "Layoffs: SQL Cleaning and EDA", tool: "MySQL", image: "", link: "",
      text: "Removed duplicates with ROW_NUMBER(), standardised values and handled NULLs, then explored trends using CTEs, DENSE_RANK() and rolling totals." }
  ],
  learning: "Currently taking a Data Scientist course. Done: Pandas, Matplotlib, Seaborn, EDA and linear regression. Next: logistic regression.",
  certificates: ["Design Thinking: A Primer (NPTEL)", "Generative AI for Beginners (Simplilearn SkillUp)", "Introduction to Cyber Security (Simplilearn SkillUp)", "Digital Marketing Strategy", "ALGORUSH DSA Bootcamp (CSI-XIE)"]
};
