"use client";

import React from "react";
import { Box, Typography, Avatar, Grid, Button, Chip, Paper } from "@mui/material";

export default function AboutPage() {
  const skills = ["React", "Next.js", "Node.js", "JavaScript", "TypeScript", "Tailwind CSS", "Material UI","Shadcn UI","SQL","MongoDB","PostgreSql"];

//   const skills = [
//     { label: "React", path: "/" },
//   ]

  return (
    <Box sx={{ px: { xs: 2, md: 8 }, py: 6 }}>
      <Grid container spacing={6} alignItems="center">
        
        <Grid item xs={12} md={4} display="flex" justifyContent="center">
          <Avatar
            alt="Profile Picture"
            src="data:image/jpeg;base64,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" 
            sx={{ width: 220, height: 220, boxShadow: 4 }}
          />
        </Grid>

        {/* Right Side - About Info */}
        <Grid item xs={12} md={8}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            About Me
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Hi, I'm <b>Mahendra Singh</b>, a passionate full-stack developer who loves building
            modern web applications with cutting-edge technologies.  
            I specialize in creating scalable, user-friendly, and high-performance
            applications that make a real impact.
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            With experience in frontend and backend development, I enjoy solving problems,
            learning new tools, and continuously improving my skills. 
          </Typography>

          {/* Skills Section */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Skills
            </Typography>
            <Paper sx={{ p: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
              {skills.map((skill) => (
                <Chip key={skill} label={skill} color="primary" variant="outlined" />
              ))}
            </Paper>
          </Box>

          {/* Call to Action */}
          <Box sx={{ mt: 4 }}>
            <Button variant="contained" color="primary" size="large" href="/projects">
              View My Projects
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
