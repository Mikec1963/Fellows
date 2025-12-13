import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// =============================================
// FELLOWS
// =============================================

export const getFellows = async () => {
  const { data, error } = await supabase
    .from('fellows')
    .select('*')
    .order('name');
  
  if (error) throw error;
  return data;
};

export const getFellowById = async (id) => {
  const { data, error } = await supabase
    .from('fellows')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
};

export const updateFellow = async (id, updates) => {
  const { data, error } = await supabase
    .from('fellows')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// =============================================
// PROJECTS
// =============================================

export const getProjects = async () => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const getProjectsByStatus = async (status) => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('status', status)
    .order('due_date');
  
  if (error) throw error;
  return data;
};

export const getUnassignedProjects = async () => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .in('status', ['draft', 'open'])
    .order('due_date');
  
  if (error) throw error;
  return data;
};

export const createProject = async (project) => {
  const { data, error } = await supabase
    .from('projects')
    .insert(project)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const updateProject = async (id, updates) => {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const assignProject = async (projectId, fellowIds) => {
  const { data, error } = await supabase
    .from('projects')
    .update({ 
      assigned_fellow_ids: fellowIds,
      status: 'assigned'
    })
    .eq('id', projectId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// =============================================
// FEEDBACK
// =============================================

export const submitFeedback = async (feedback) => {
  const { data, error } = await supabase
    .from('project_feedback')
    .insert(feedback)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getFeedbackForFellow = async (fellowId) => {
  const { data, error } = await supabase
    .from('project_feedback')
    .select('*, projects(title)')
    .eq('fellow_id', fellowId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

// =============================================
// LEARNING
// =============================================

export const getLearningModules = async () => {
  const { data, error } = await supabase
    .from('learning_modules')
    .select('*, learning_resources(*)')
    .eq('is_active', true)
    .order('sort_order');
  
  if (error) throw error;
  return data;
};

export const getLearningProgress = async (fellowId) => {
  const { data, error } = await supabase
    .from('fellow_learning_progress')
    .select('resource_id, completed_at')
    .eq('fellow_id', fellowId);
  
  if (error) throw error;
  return data;
};

export const markResourceComplete = async (fellowId, resourceId) => {
  const { data, error } = await supabase
    .from('fellow_learning_progress')
    .insert({ fellow_id: fellowId, resource_id: resourceId })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// =============================================
// COMMUNICATIONS
// =============================================

export const getCommunications = async () => {
  const { data, error } = await supabase
    .from('communications')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const sendCommunication = async (message) => {
  const { data, error } = await supabase
    .from('communications')
    .insert({
      ...message,
      status: 'sent',
      sent_at: new Date().toISOString()
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// =============================================
// EVENTS
// =============================================

export const getUpcomingEvents = async () => {
  const today = new Date().toISOString().split('T')[0];
  
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .gte('event_date', today)
    .eq('is_active', true)
    .order('event_date');
  
  if (error) throw error;
  return data;
};

// =============================================
// AV MEMBERS & CAPTAINS
// =============================================

export const getAvMembers = async () => {
  const { data, error } = await supabase
    .from('av_members')
    .select('*')
    .order('name');
  
  if (error) throw error;
  return data;
};

export const getCaptains = async () => {
  const { data, error } = await supabase
    .from('captains')
    .select('*');
  
  if (error) throw error;
  return data;
};

// =============================================
// FILE UPLOADS
// =============================================

export const uploadFile = async (bucket, path, file) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: true
    });
  
  if (error) throw error;
  
  // Get public URL
  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);
  
  return urlData.publicUrl;
};

export const uploadProfilePicture = async (fellowId, file) => {
  const fileExt = file.name.split('.').pop();
  const filePath = `profiles/${fellowId}.${fileExt}`;
  return uploadFile('avatars', filePath, file);
};

export const uploadProjectAttachment = async (projectId, file) => {
  const filePath = `projects/${projectId}/${file.name}`;
  return uploadFile('attachments', filePath, file);
};
