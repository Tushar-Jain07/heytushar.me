import '@testing-library/jest-dom';
import projectsData from '../src/data/projects';

describe('Projects Data', () => {
  it('has valid project entries', () => {
    expect(projectsData.length).toBeGreaterThan(0);
    projectsData.forEach(project => {
      expect(project.title).toBeDefined();
      expect(project.category).toBeDefined();
      expect(project.description).toBeDefined();
      expect(project.image).toBeDefined();
      expect(project.githubUrl || project.liveUrl).toBeDefined();
    });
  });

  it('each project has valid URLs when provided', () => {
    projectsData.forEach(project => {
      if (project.githubUrl) {
        expect(project.githubUrl).toMatch(/^https?:\/\/.+/);
      }
      if (project.liveUrl) {
        expect(project.liveUrl).toMatch(/^https?:\/\/.+/);
      }
    });
  });
});