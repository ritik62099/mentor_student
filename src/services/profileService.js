// src/services/profileService.js
import { profileAPI, careerAPI } from './api';

// Get user profile + career suggestions
export const getDashboardData = async () => {
  try {
    // 1. Get user profile
    const profileRes = await profileAPI.getProfile();
    const user = profileRes.data;

    // 2. Prepare data for AI analysis
   const { skills = [], interests = [], projects = '', resumeText: storedResume = '' } = user.profile || {};
const resumeText = storedResume || projects;


    // 3. Get AI career suggestions
    const careerRes = await careerAPI.analyzeProfile({
      skills,
      interests,
      resumeText
    });

    return {
      user,
      suggestions: careerRes.data.suggestions || []
    };
  } catch (error) {
    console.error('Failed to load dashboard data:', error);
    throw error;
  }
};