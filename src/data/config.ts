import { parse } from 'yaml';

import siteRaw from '../config/site.yaml?raw';
import projectsRaw from '../config/projects.yaml?raw';
import certificatesRaw from '../config/certificates.yaml?raw';
import certificationsRaw from '../config/certifications.yaml?raw';

export const siteConfig = parse(siteRaw);
export const projectsConfig = parse(projectsRaw);
export const certificatesConfig = parse(certificatesRaw);
export const certificationsConfig = parse(certificationsRaw);
