// Project Service for API operations
import { apiService } from './api';
import type {
  Project,
  Role,
  UserProjectRoleAssignment,
  User,
  ProjectWithAssignments,
  CreateProjectRequest,
  UpdateProjectRequest,
  Session
} from '../types/project';

class ProjectService {
  // Project CRUD operations
  async getProjects(): Promise<Project[]> {
    return apiService.get<Project[]>('/api/projects/');
  }

  async getProject(id: string): Promise<Project> {
    return apiService.get<Project>(`/api/projects/${id}/`);
  }

  async createProject(project: CreateProjectRequest): Promise<Project> {
    return apiService.post<Project>('/api/projects/', project);
  }

  async updateProject(id: string, project: UpdateProjectRequest): Promise<Project> {
    return apiService.patch<Project>(`/api/projects/${id}/`, project);
  }

  async deleteProject(id: string): Promise<void> {
    return apiService.delete<void>(`/api/projects/${id}/`);
  }

  // Role operations
  async getRoles(): Promise<Role[]> {
    return apiService.get<Role[]>('/api/roles/');
  }

  // User-Project-Role assignments
  async getUserProjectRoles(): Promise<UserProjectRoleAssignment[]> {
    return apiService.get<UserProjectRoleAssignment[]>('/api/user-project-roles/');
  }

  async createUserProjectRole(assignment: {
    user_id: string;
    role_id: string;
    project_id: string;
  }): Promise<UserProjectRoleAssignment> {
    return apiService.post<UserProjectRoleAssignment>('/api/user-project-roles/', assignment);
  }

  async deleteUserProjectRole(id: string): Promise<void> {
    return apiService.delete<void>(`/api/user-project-roles/${id}/`);
  }

  // Users
  async getUsers(): Promise<User[]> {
    return apiService.get<User[]>('/api/users/');
  }

  async getUserWithProjectsRoles(id: string): Promise<User> {
    return apiService.get<User>(`/api/users/${id}/projects-roles/`);
  }

  // Combined operations for mentor projects
  async getMentorProjects(mentorId: string): Promise<ProjectWithAssignments[]> {
    try {
      const [projects, assignments, users] = await Promise.all([
        this.getProjects(),
        this.getUserProjectRoles(),
        this.getUsers()
      ]);

      // Filter assignments for this mentor
      const mentorAssignments = assignments.filter(
        assignment => assignment.user_id === mentorId && assignment.role_name.toLowerCase() === 'mentor'
      );

      // Get projects where this user is a mentor
      const mentorProjectIds = mentorAssignments.map(assignment => assignment.project_id);
      const mentorProjects = projects.filter(project => mentorProjectIds.includes(project.id));

      // Enhance projects with assignment data
      return mentorProjects.map(project => {
        const projectAssignments = assignments.filter(assignment => assignment.project_id === project.id);
        
        const mentors = users.filter(user => 
          projectAssignments.some(assignment => 
            assignment.user_id === user.id && assignment.role_name.toLowerCase() === 'mentor'
          )
        );

        const mentees = users.filter(user => 
          projectAssignments.some(assignment => 
            assignment.user_id === user.id && assignment.role_name.toLowerCase() === 'mentee'
          )
        );

        return {
          ...project,
          assignments: projectAssignments,
          mentors,
          mentees
        };
      });
    } catch (error) {
      console.error('Error fetching mentor projects:', error);
      throw error;
    }
  }

  // Mock session service (to be replaced with real API when available)
  async getProjectSessions(projectId: string, mentorId: string): Promise<Session[]> {
    // Mock data - replace with real API call when backend is ready
    const mockSessions: Session[] = [
      {
        id: '1',
        project_id: projectId,
        mentor_id: mentorId,
        mentee_id: '3',
        title: 'Python Fundamentals Session',
        description: 'Introduction to Python basics and syntax',
        scheduled_date: '2024-01-15T14:00:00Z',
        duration_minutes: 60,
        status: 'scheduled',
        meeting_link: 'https://meet.google.com/abc-def-ghi',
        notes: 'Prepare basic Python examples',
        created_at: '2024-01-10T10:00:00Z',
        updated_at: '2024-01-10T10:00:00Z',
        mentor_name: 'Michael Chen',
        mentee_name: 'Emily Rodriguez'
      },
      {
        id: '2',
        project_id: projectId,
        mentor_id: mentorId,
        mentee_id: '4',
        title: 'Data Analysis Workshop',
        description: 'Working with pandas and data visualization',
        scheduled_date: '2024-01-12T10:00:00Z',
        duration_minutes: 90,
        status: 'completed',
        meeting_link: 'https://meet.google.com/xyz-abc-def',
        notes: 'Covered pandas basics, matplotlib introduction',
        created_at: '2024-01-08T09:00:00Z',
        updated_at: '2024-01-12T11:30:00Z',
        mentor_name: 'Michael Chen',
        mentee_name: 'James Wilson'
      }
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return mockSessions.filter(session => 
      session.project_id === projectId && session.mentor_id === mentorId
    );
  }

  async createSession(session: Omit<Session, 'id' | 'created_at' | 'updated_at' | 'mentor_name' | 'mentee_name'>): Promise<Session> {
    // Mock implementation - replace with real API call
    const newSession: Session = {
      ...session,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      mentor_name: 'Current Mentor',
      mentee_name: 'Selected Mentee'
    };

    await new Promise(resolve => setTimeout(resolve, 300));
    return newSession;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session> {
    // Mock implementation - replace with real API call
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      id,
      project_id: 'mock-project',
      mentor_id: 'mock-mentor',
      mentee_id: 'mock-mentee',
      title: 'Updated Session',
      scheduled_date: new Date().toISOString(),
      duration_minutes: 60,
      status: 'scheduled',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      mentor_name: 'Current Mentor',
      mentee_name: 'Selected Mentee',
      ...updates
    };
  }

  async deleteSession(id: string): Promise<void> {
    // Mock implementation - replace with real API call
    await new Promise(resolve => setTimeout(resolve, 300));
  }
}

export const projectService = new ProjectService();