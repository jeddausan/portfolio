import { Cloud, Code2, Database, Sparkles, Warehouse, Wrench } from 'lucide-react';
import type { SkillGroup } from '../content/types';

const map = { warehouse: Warehouse, code: Code2, sparkles: Sparkles, database: Database, wrench: Wrench, cloud: Cloud };

export function GroupIcon({ name, size = 20, className }: { name: SkillGroup['icon']; size?: number; className?: string }) {
  const I = map[name];
  return <I size={size} className={className} aria-hidden />;
}
