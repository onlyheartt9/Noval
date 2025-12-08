-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.Background (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  level jsonb,
  forces text,
  description text,
  noval_id bigint,
  CONSTRAINT Background_pkey PRIMARY KEY (id),
  CONSTRAINT Background_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id),
  CONSTRAINT Background_noval_id_fkey FOREIGN KEY (noval_id) REFERENCES public.Noval(id)
);
CREATE TABLE public.Chapter (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  characters jsonb,
  content text,
  title text,
  noval_id bigint,
  CONSTRAINT Chapter_pkey PRIMARY KEY (id),
  CONSTRAINT Chapter_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id),
  CONSTRAINT Chapter_noval_id_fkey FOREIGN KEY (noval_id) REFERENCES public.Noval(id)
);
CREATE TABLE public.Character (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  age bigint,
  gender text,
  description text,
  events text,
  skills text,
  force text,
  stage text,
  stage_description text,
  items text,
  noval_id bigint,
  CONSTRAINT Character_pkey PRIMARY KEY (id),
  CONSTRAINT Character_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id),
  CONSTRAINT Character_noval_id_fkey FOREIGN KEY (noval_id) REFERENCES public.Noval(id)
);
CREATE TABLE public.Events (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  time text,
  description text,
  name text,
  noval_id bigint,
  CONSTRAINT Events_pkey PRIMARY KEY (id),
  CONSTRAINT Events_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id),
  CONSTRAINT Events_noval_id_fkey FOREIGN KEY (noval_id) REFERENCES public.Noval(id)
);
CREATE TABLE public.Forces (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  name text,
  description text,
  noval_id bigint,
  CONSTRAINT Forces_pkey PRIMARY KEY (id),
  CONSTRAINT Forces_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id),
  CONSTRAINT Forces_noval_id_fkey FOREIGN KEY (noval_id) REFERENCES public.Noval(id)
);
CREATE TABLE public.Noval (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  name text,
  description text,
  CONSTRAINT Noval_pkey PRIMARY KEY (id)
);