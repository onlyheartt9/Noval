-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.Background (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  level jsonb,
  forces text,
  description text,
  CONSTRAINT Background_pkey PRIMARY KEY (id),
  CONSTRAINT Background_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE public.Chapter (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  characters jsonb,
  content text,
  title text,
  CONSTRAINT Chapter_pkey PRIMARY KEY (id),
  CONSTRAINT Chapter_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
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
  CONSTRAINT Character_pkey PRIMARY KEY (id),
  CONSTRAINT Character_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE public.Events (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  time text,
  description text,
  name text,
  CONSTRAINT Events_pkey PRIMARY KEY (id),
  CONSTRAINT Events_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE public.Forces (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  user_id uuid,
  name text,
  description text,
  CONSTRAINT Forces_pkey PRIMARY KEY (id),
  CONSTRAINT Forces_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE public.instruments (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  name text NOT NULL,
  CONSTRAINT instruments_pkey PRIMARY KEY (id)
);