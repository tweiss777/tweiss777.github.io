import type { Tool } from '../../data/toolkit';

import amazonWebServices from 'devicon/icons/amazonwebservices/amazonwebservices-plain.svg?url';
import docker from 'devicon/icons/docker/docker-plain.svg?url';
import express from 'devicon/icons/express/express-original.svg?url';
import git from 'devicon/icons/git/git-plain.svg?url';
import javascript from 'devicon/icons/javascript/javascript-plain.svg?url';
import mongodb from 'devicon/icons/mongodb/mongodb-plain.svg?url';
import mysql from 'devicon/icons/mysql/mysql-original.svg?url';
import nestjs from 'devicon/icons/nestjs/nestjs-original.svg?url';
import nextjs from 'devicon/icons/nextjs/nextjs-plain.svg?url';
import nodejs from 'devicon/icons/nodejs/nodejs-plain.svg?url';
import postgresql from 'devicon/icons/postgresql/postgresql-plain.svg?url';
import python from 'devicon/icons/python/python-plain.svg?url';
import react from 'devicon/icons/react/react-original.svg?url';
import redux from 'devicon/icons/redux/redux-original.svg?url';
import salesforce from 'devicon/icons/salesforce/salesforce-plain.svg?url';
import sass from 'devicon/icons/sass/sass-original.svg?url';
import supabase from 'devicon/icons/supabase/supabase-plain.svg?url';
import tailwindcss from 'devicon/icons/tailwindcss/tailwindcss-original.svg?url';
import terraform from 'devicon/icons/terraform/terraform-plain.svg?url';
import typescript from 'devicon/icons/typescript/typescript-plain.svg?url';
import vercel from 'devicon/icons/vercel/vercel-original.svg?url';
import vitest from 'devicon/icons/vitest/vitest-plain.svg?url';
import vuejs from 'devicon/icons/vuejs/vuejs-plain.svg?url';

export const toolIcons: Record<NonNullable<Tool['icon']>, string> = {
  'react-original': react,
  'nextjs-plain': nextjs,
  'vuejs-plain': vuejs,
  'redux-original': redux,
  'typescript-plain': typescript,
  'javascript-plain': javascript,
  'tailwindcss-plain': tailwindcss,
  'sass-original': sass,
  'nodejs-plain': nodejs,
  'nestjs-original': nestjs,
  'express-original': express,
  'python-plain': python,
  'mongodb-plain': mongodb,
  'postgresql-plain': postgresql,
  'mysql-original': mysql,
  'amazonwebservices-plain': amazonWebServices,
  'supabase-plain': supabase,
  'vercel-original': vercel,
  'docker-plain': docker,
  'terraform-plain': terraform,
  'git-plain': git,
  'vitest-plain': vitest,
  'salesforce-plain': salesforce,
};
