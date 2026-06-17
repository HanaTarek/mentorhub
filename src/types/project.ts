// Project-related TypeScript interfaces
export interface Project {
  id: string;
  name: string;
  description?: string;
  kpis: string;
  evaluationCriteria: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Role {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface UserProjectRoleAssignment {
  id: string;
  user_id: string;
  role_id: string;
  project_id: string;
  user_name: string;
  role_name: string;
  project_name: string;
}

export interface User {
  id: string;
  email: string;
  eed: string;
  name?: string;
  job_title?: string;
  department?: string;
  location?: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProjectWithAssignments extends Project {
  assignments: UserProjectRoleAssignment[];
  mentors: User[];
  mentees: User[];
}

// Session-related interfaces (for future API implementation)
export interface Session {
  id: string;
  project_id: string;
  mentor_id: string;
  mentee_id: string;
  title: string;
  description?: string;
  scheduled_date: string;
  duration_minutes: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'in_progress';
  meeting_link?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  mentor_name: string;
  mentee_name: string;
}

export interface CreateProjectRequest {
  name: string;
  description?: string;
  kpis: string;
  evaluationCriteria: Record<string, any>;
}

export interface UpdateProjectRequest extends Partial<CreateProjectRequest> {}