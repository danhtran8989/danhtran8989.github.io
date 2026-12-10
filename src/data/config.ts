import { parse } from 'yaml';

import siteRaw from '../config/site.yaml?raw';
import siteViRaw from '../config/site.vi.yaml?raw';
import projectsRaw from '../config/projects.yaml?raw';
import projectsViRaw from '../config/projects.vi.yaml?raw';
import certificatesRaw from '../config/certificates.yaml?raw';
import certificatesViRaw from '../config/certificates.vi.yaml?raw';
import certificationsRaw from '../config/certifications.yaml?raw';
import certificationsViRaw from '../config/certifications.vi.yaml?raw';

export const siteConfig = parse(siteRaw);
export const siteViConfig = parse(siteViRaw);

export const projectsConfig = parse(projectsRaw);
export const projectsViConfig = parse(projectsViRaw);

export const certificatesConfig = parse(certificatesRaw);
export const certificatesViConfig = parse(certificatesViRaw);

export const certificationsConfig = parse(certificationsRaw);
export const certificationsViConfig = parse(certificationsViRaw);
