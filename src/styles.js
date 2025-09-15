const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px 60px",
    backgroundColor: "#1976d2",
    color: "#fff",
    top: 0,
    borderRadius: "12px",
    border: "2px solid #1565c0",
    zIndex: 100,
    boxShadow: "0 3px 14px rgba(25, 118, 210, 0.10)",
    transition: "all 0.35s",
    "@media (max-width: 800px)": {
      flexDirection: "column",
      padding: "10px 18px"
    },
  },

  navItem: {
    margin: "0 18px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "1.2rem",
    transition: "color 0.3s, transform 0.2s",
    "&:hover": {
      color: "#ffd54f",
      transform: "scale(1.1)",
    },
    "@media (max-width: 800px)": {
      margin: "8px 0"
    },
  },

  heroSection: {
    minHeight: "60vh",
    background: "linear-gradient(120deg, #004ba0 40%, #1976d2 85%)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "70px 16px 50px 16px",
    borderRadius: "0 0 30px 30px",
    boxShadow: "0 6px 36px rgba(25,118,210,0.12)",
    transition: "all 0.4s",
    "@media (max-width: 800px)": {
      padding: "48px 8px 30px 8px"
    },
  },

  slogan: {
    fontSize: "2rem",
    color: "#ffe082",
    fontWeight: "600",
    marginBottom: "18px",
  },

  heading: {
    fontWeight: "bold",
    marginBottom: "18px",
    fontSize: "3.2rem",
    letterSpacing: "2px",
    transition: "color 0.32s, transform 0.18s",
    "&:hover": {
      color: "#ffd54f",
      transform: "scale(1.05)",
    },
    "@media (max-width: 800px)": {
      fontSize: "2.1rem"
    },
  },

  subText: {
    fontSize: "1.25rem",
    fontWeight: "400",
    marginBottom: "28px",
    color: "#fffde7",
    lineHeight: "2rem",
    transition: "color 0.27s, transform 0.13s",
    "&:hover": {
      color: "#ffd54f",
      transform: "scale(1.04)",
    },
    "@media (max-width: 800px)": {
      fontSize: "1rem",
      lineHeight: "1.7rem"
    },
  },

  bigInfo: {
    fontSize: "1.19rem",
    marginBottom: "12px",
    color: "#ffd54f",
    fontWeight: "500"
  },

  eventInfo: {
    fontSize: "1.08rem",
    color: "#b3e5fc",
    marginBottom: "10px",
    fontStyle: "italic"
  },

  button: {
    backgroundColor: "#ffd54f",
    color: "#1565c0",
    fontWeight: "bold",
    padding: "18px 44px",
    borderRadius: "10px",
    fontSize: "1.22rem",
    letterSpacing: "1px",
    boxShadow: "0 5px 15px rgba(255,213,79,0.18)",
    transition: "background 0.32s, transform 0.18s, box-shadow 0.23s",
    "&:hover": {
      backgroundColor: "#fff176",
      transform: "scale(1.09)",
      boxShadow: "0 12px 32px rgba(222,222,22,0.21)",
    },
  },

  gridSection: {
    width: "100%",
    margin: "0 auto",
    padding: "44px 9px",
    background: "#fffde7",
    minHeight: "48vh",
    transition: "background 0.4s",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: "17px",
    boxShadow: "0 2px 26px rgba(33,150,243,0.13)",
    padding: "2.5rem 2rem",
    margin: "1rem",
    textAlign: "center",
    height: '100%',
    minHeight: "210px",
    display:'flex',
    flexDirection:'column',
    justifyContent:'center',
    transition: "transform 0.24s, box-shadow 0.24s, background 0.22s",
    "&:hover": {
      transform: "scale(1.06)",
      boxShadow: "0 8px 27px rgba(255,204,0,0.21)",
      background: "#fffde7",
    },
  },

  section: {
    minHeight: "45vh",
    padding: "58px 16px",
    textAlign: "center",
    background: "#f4f4f4",
    borderRadius:'20px',
    marginTop:'30px',
    transition: "background 0.4s, color 0.4s",
    "@media (max-width: 800px)": {
      padding: "42px 6px"
    },
  },

  rulesList: {
    maxWidth:'900px',
    margin:'0 auto',
    padding: '0',
    listStyle: 'decimal',
    fontSize: '1.1rem',
    textAlign:'left',
    color:'#263238',
    lineHeight:'2.1',
    fontWeight:'500'
  },

  sectionHeading: {
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    fontSize: "2.6rem",
    fontWeight: "bold",
    color:'#1565c0',
    marginBottom: "25px",
    transition: "color 0.3s, transform 0.22s",
    "&:hover": {
      color: "#ffd54f",
      transform: "scale(1.04)",
    },
    "@media (max-width: 800px)": {
      fontSize: "1.7rem"
    },
  },

  sectionText: {
    fontSize: "1.15rem",
    lineHeight: "2.07rem",
    marginBottom: "18px",
    color: "#1976d2",
    transition: "color 0.25s, transform 0.17s",
    "&:hover": {
      color: "#ffd54f",
      transform: "scale(1.01)",
    },
    "@media (max-width: 800px)": {
      fontSize: "1rem",
      lineHeight: "1.6rem"
    },
  },

  contactInfo: {
    fontSize: "1.12rem",
    marginBottom: "15px",
    color:'#fff',
    transition: "color 0.21s, transform 0.18s",
    "&:hover": {
      color: "#ffd54f",
      transform: "scale(1.06)",
    },
  },

  footer: {
    width:'100%',
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'#1565c0',
    color:'#fff',
    padding:'36px 0',
    fontSize:'1.13rem',
    borderRadius:'0 0 20px 20px',
    marginTop:'40px',
    boxShadow:'0 0 90px rgba(25,118,210,0.23)',
    transition: "background 0.4s, color 0.4s",
  },

  socialLinks: {
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    gap:'22px',
    marginTop:'18px',
  },
  socialIcon:{
    fontSize:'2.2rem',
    color:'#ffd54f',
    transition:'color 0.23s, transform 0.18s',
    '&:hover':{
      color: '#fff',
      transform: 'scale(1.2)'
    }
  }
};

export default styles;
