-- Fix 1: Add DELETE and UPDATE policies for completed_activities table
CREATE POLICY "Users can delete own completed" 
ON public.completed_activities FOR DELETE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update own completed" 
ON public.completed_activities FOR UPDATE 
USING (auth.uid() = user_id);

-- Fix 2: Add database-level input validation constraints

-- Add length constraints to profiles table
ALTER TABLE public.profiles 
ADD CONSTRAINT profiles_email_length CHECK (char_length(email) <= 255),
ADD CONSTRAINT profiles_name_length CHECK (char_length(name) <= 100),
ADD CONSTRAINT profiles_phone_length CHECK (char_length(phone_number) <= 20);

-- Add length constraints to plants table
ALTER TABLE public.plants 
ADD CONSTRAINT plants_name_length CHECK (char_length(name) <= 100);

-- Add length constraints to plant_types table  
ALTER TABLE public.plant_types 
ADD CONSTRAINT plant_types_name_length CHECK (char_length(name) <= 100),
ADD CONSTRAINT plant_types_icon_length CHECK (char_length(icon) <= 10);

-- Add length constraints to activity_types table
ALTER TABLE public.activity_types 
ADD CONSTRAINT activity_types_name_length CHECK (char_length(name) <= 100),
ADD CONSTRAINT activity_types_icon_length CHECK (char_length(icon) <= 10),
ADD CONSTRAINT activity_types_color_length CHECK (char_length(color) <= 50);

-- Add length constraints to activities table
ALTER TABLE public.activities 
ADD CONSTRAINT activities_frequency_length CHECK (char_length(frequency) <= 50);

-- Add length constraints to audit_logs table
ALTER TABLE public.audit_logs 
ADD CONSTRAINT audit_logs_action_length CHECK (char_length(action) <= 100),
ADD CONSTRAINT audit_logs_entity_type_length CHECK (char_length(entity_type) <= 100),
ADD CONSTRAINT audit_logs_ip_address_length CHECK (char_length(ip_address) <= 45),
ADD CONSTRAINT audit_logs_user_agent_length CHECK (char_length(user_agent) <= 500);