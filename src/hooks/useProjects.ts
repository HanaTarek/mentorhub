// Custom hooks for project management
import { useState, useEffect, useCallback } from 'react';
import { projectService } from '../services/projectService';
import { ApiError } from '../services/api';
import type { ProjectWithAssignments, Session } from '../types/project';

export function useMentorProjects(mentorId: string) {
  const [projects, setProjects] = useState<ProjectWithAssignments[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectService.getMentorProjects(mentorId);
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
      console.error('Error fetching mentor projects:', err);
    } finally {
      setLoading(false);
    }
  }, [mentorId]);

  useEffect(() => {
    if (mentorId) {
      fetchProjects();
    }
  }, [fetchProjects, mentorId]);

  const refetch = useCallback(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects,
    loading,
    error,
    refetch
  };
}

export function useProjectSessions(projectId: string, mentorId: string) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSessions = useCallback(async () => {
    if (!projectId || !mentorId) return;

    try {
      setLoading(true);
      setError(null);
      const data = await projectService.getProjectSessions(projectId, mentorId);
      setSessions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sessions');
      console.error('Error fetching project sessions:', err);
    } finally {
      setLoading(false);
    }
  }, [projectId, mentorId]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const createSession = useCallback(async (sessionData: Omit<Session, 'id' | 'created_at' | 'updated_at' | 'mentor_name' | 'mentee_name'>) => {
    try {
      const newSession = await projectService.createSession(sessionData);
      setSessions(prev => [...prev, newSession]);
      return newSession;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create session');
      throw err;
    }
  }, []);

  const updateSession = useCallback(async (id: string, updates: Partial<Session>) => {
    try {
      const updatedSession = await projectService.updateSession(id, updates);
      setSessions(prev => prev.map(session => 
        session.id === id ? updatedSession : session
      ));
      return updatedSession;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update session');
      throw err;
    }
  }, []);

  const deleteSession = useCallback(async (id: string) => {
    try {
      await projectService.deleteSession(id);
      setSessions(prev => prev.filter(session => session.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete session');
      throw err;
    }
  }, []);

  const refetch = useCallback(() => {
    fetchSessions();
  }, [fetchSessions]);

  return {
    sessions,
    loading,
    error,
    createSession,
    updateSession,
    deleteSession,
    refetch
  };
}