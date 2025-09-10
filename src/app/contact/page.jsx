"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [open, setOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

  
    setOpen(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Box sx={{ px: { xs: 2, md: 8 }, py: 6 }}>
      <Paper elevation={4} sx={{ p: 4, maxWidth: 600, mx: "auto", borderRadius: 3 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
          Contact Me
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" paragraph>
          Have a question or want to work together? Fill out the form below.
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Your Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Your Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={4}
            required
          />

          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Button variant="contained" color="primary" size="large" type="submit">
              Send Message
            </Button>
          </Box>
        </form>
      </Paper>

      <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="success" sx={{ width: "100%" }}>
          Your message has been sent!
        </Alert>
      </Snackbar>
    </Box>
  );
}
