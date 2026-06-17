export type Category =
  | 'ml'
  | 'bigdata'
  | 'preprocesamiento'
  | 'metricas'
  | 'correlacion';

export interface Concept {
  id: string;
  name: string;
  category: Category;
  shortDefinition: string;
  description: string;
  tags?: string[];
}

export interface CategoryMeta {
  id: Category | 'todos';
  label: string;
  color: string;
}
