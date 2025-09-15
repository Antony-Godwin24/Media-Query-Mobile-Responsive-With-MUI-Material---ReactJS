import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  Link,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import styles from "./styles";
import { GitHub, LinkedIn } from "@mui/icons-material";

const hackathonCards = [
  {
    title: "Prizes",
    desc: "Win laptops, swags, cash prizes, exclusive mentorships, and surprise awards!",
    color: "lightblue",
  },
  {
    title: "Themes",
    desc: "Web3, AI/ML, Fintech, Healthcare, Sustainability, IoT, EdTech & More!",
    color: "lightblue",
  },
  {
    title: "Mentorship",
    desc: "Learn from industry experts via hands-on workshops and live sessions.",
    color: "lightblue",
  },
  {
    title: "Networking",
    desc: "Meet fellow innovators, collaborate, and form lifelong connections.",
    color: "lightblue",
  },
  {
    title: "Rules",
    desc: "48-hour coding, team of 2-4, use open source, no plagiarism. All students eligible!",
    color: "lightblue",
  },
];

const rules = [
  {
    icon: "👥",
    text: "Team size: 2-4 members.",
    color: "#ffe082",
  },
  {
    icon: "⏰",
    text: "Duration: 48 hours hackathon, in-person and virtual.",
    color: "#b3e5fc",
  },
  {
    icon: "🎓",
    text: "Eligibility: Any college student. Show ID at registration.",
    color: "#f8bbd0",
  },
  {
    icon: "🌐",
    text: "Submissions must be original. Open source tools allowed.",
    color: "#c8e6c9",
  },
  {
    icon: "📝",
    text: "Judging: Innovation, Impact, Code Quality, Presentation.",
    color: "#d7ccc8",
  },
  {
    icon: "🚫",
    text: "No plagiarism or cheating. Disqualification for violations.",
    color: "#ffab91",
  },
  {
    icon: "🏆",
    text: "Top 3 teams win laptops, prizes, certificates.",
    color: "#e1bee7",
  },
];

const App = () => {
  const [open, setOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const isMobile = useMediaQuery("(max-width:800px)");

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setOpen(true);
  };

  const handleNavClick = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <Box>
      <Box sx={styles.nav}>
        <Typography sx={styles.navItem} onClick={() => handleNavClick("home")}>
          Home
        </Typography>
        <Typography sx={styles.navItem} onClick={() => handleNavClick("about")}>
          About
        </Typography>
        <Typography sx={styles.navItem} onClick={() => handleNavClick("rules")}>
          Rules
        </Typography>
        <Typography
          sx={styles.navItem}
          onClick={() => handleNavClick("contact")}
        >
          Contact
        </Typography>
      </Box>

      {/* Hero Section */}
      <Box id="home" sx={styles.heroSection}>
        <Typography sx={styles.slogan}>Hack. Connect. Win. Impact!</Typography>
        <Typography sx={styles.heading}>
          Trichy College Hackathon 2025
        </Typography>
        <Typography sx={styles.subText}>
          Hosted at{" "}
          <span style={{ color: "#ffd54f", fontWeight: "bold" }}>
            ABC College
          </span>{" "}
          - Sept 27-29, 2025.
          <br />
          Where ideas become reality. Are you ready?
        </Typography>
        <Typography sx={styles.bigInfo}>
          <b>Event Date:</b> Sept 27-29, 2025 | <b>Location:</b> ABC College,
          Trichy
        </Typography>
        <Typography sx={styles.eventInfo}>
          48 hours | 2-4 per team | Prizes worth ₹2 Lakhs
        </Typography>
        <Button sx={styles.button}>Register Now</Button>
      </Box>

      {/* Cards Section: Prize, Themes, etc. */}
      <Box id="about" sx={styles.gridSection}>
        <Typography sx={styles.sectionHeading}>
          Hackathon Highlights & Rules
        </Typography>
        <Grid
          container
          spacing={isMobile ? 2 : 4}
          justifyContent="center"
          alignItems="stretch"
        >
          {hackathonCards.map((card) => (
            <Grid item xs={12} sm={6} md={2} key={card.title}>
              <Box
                sx={{
                  ...styles.card,
                  backgroundColor: card.color,
                  color: "#1565c0",
                  cursor: "pointer",
                  minHeight: isMobile ? "160px" : "210px",
                  height: "100%",
                }}
                onClick={() => handleCardClick(card)}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", marginBottom: "18px" }}
                >
                  {card.title}
                </Typography>
                <Typography sx={styles.sectionText}>{card.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box id="rules" sx={styles.section}>
        <Typography sx={styles.sectionHeading}>Hackathon Rules</Typography>
        <Grid
          container
          spacing={2}
          justifyContent="center"
          alignItems="stretch"
          sx={{ marginTop: "16px" }}
        >
          {rules.map((rule, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Box
                sx={{
                  background: rule.color,
                  borderRadius: "15px",
                  padding: "1.2rem 1rem",
                  boxShadow: "0 3px 14px rgba(25,118,210,0.07)",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "1.2rem",
                  minHeight: "90px",
                  fontSize: "1.13rem",
                  fontWeight: 500,
                  color: "#263238",
                  transition: "transform 0.28s, box-shadow 0.28s",
                  "&:hover": {
                    transform: "scale(1.04)",
                    boxShadow: "0 10px 30px rgba(33,150,243,0.12)",
                  },
                }}
              >
                <span style={{ fontSize: "2rem" }}>{rule.icon}</span>
                <span>{rule.text}</span>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Eligibility & Contact */}
      <Box
        id="contact"
        sx={{ ...styles.section, backgroundColor: "#222", color: "#fff" }}
      >
        <Typography sx={styles.sectionHeading}>
          Eligibility & Contact
        </Typography>
        <Typography sx={styles.sectionText}>
          <b>Eligibility:</b> Open to all college students (undergrad &
          postgrad). Teams should carry valid student ID cards.
        </Typography>
        <Typography sx={styles.contactInfo}>
          <b>Email:</b> hackathon@college.edu
        </Typography>
        <Typography sx={styles.contactInfo}>
          <b>Phone:</b> +91 98765 43210
        </Typography>
      </Box>

      {/* Footer */}
      <Box sx={styles.footer}>
        <Typography>
          © 2025 ABC College Hackathon | Powered by MERN & Web3 | Designed by
          Antony
        </Typography>
        <Box sx={styles.socialLinks}>
          <Link
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedIn sx={styles.socialIcon} />
          </Link>
          <Link
            href="https://github.com/your-github"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub sx={styles.socialIcon} />
          </Link>
          <Link href="mailto:hackathon@college.edu">
            <Typography sx={styles.socialIcon} component="span">
              ✉️
            </Typography>
          </Link>
        </Box>
      </Box>

      {/* Info Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle
          sx={{
            fontWeight: "bold",
            backgroundColor: selectedCard?.color || "#fff",
            color: "#1565c0",
            fontSize: "1.3rem",
          }}
        >
          {selectedCard?.title}
        </DialogTitle>
        <DialogContent
          sx={{
            padding: "2rem",
            backgroundColor: selectedCard?.color || "#fff",
            color: "#1565c0",
          }}
        >
          <Typography sx={{ fontSize: "1.18rem" }}>
            {selectedCard?.desc}
          </Typography>
          <Button
            sx={{
              width: { xs: "80%", sm: "40%", md: "20%" },
              backgroundColor: "#43a047",
              color: "#fff",
              padding: "14px 0",
              fontWeight: "bold",
              fontSize: "1.07rem",
              borderRadius: "8px",
              margin: "22px auto 0 auto",
              transition: "all 0.25s",
              boxShadow: "0 2px 8px rgba(34,139,34,0.12)",
              "&:hover": {
                transform: "scale(1.06)",
                backgroundColor: "#1b5e20",
              },
              display: "block",
            }}
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default App;
