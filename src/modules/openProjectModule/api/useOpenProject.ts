import { create } from 'zustand';
import { requester } from '@utils/requester/requester';
import type {
  State,
  RawProject,
  RawProjectSection,
  ProjectDetail,
  ProjectGoal,
  ProjectResult,
} from '../types/Types';

const pickMainImage = (images?: { image: string; is_main: boolean }[]) => {
  if (!images?.length) return '';
  const main = images.find(i => i.is_main) ?? images[0];
  return main?.image ?? '';
};

const toGoals = (sections?: RawProjectSection[]): ProjectGoal[] => {
  const goals = (sections ?? [])
    .filter(s => s.section_type === 'goals')
    .map<ProjectGoal>(s => ({
      id: s.id,
      title: s.title,
      text: s.text,
      results: [],
    }));

  const results: ProjectResult[] = (sections ?? [])
    .filter(s => s.section_type === 'results')
    .map<ProjectResult>(s => ({ id: s.id, title: s.title, text: s.text }));

  if (goals.length && results.length) {
    goals[0] = { ...goals[0], results };
  }

  return goals;
};

const adaptProject = (raw: RawProject): ProjectDetail => ({
  id: raw.id,
  title: raw.title,
  description: raw.description,
  image: pickMainImage(raw.images),
  goals: toGoals(raw.sections),
});

export const useOpenProject = create<State>((set) => ({
  item: null,
  isLoading: false,
  error: null,

  fetchById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await requester.get<RawProject>(`/api/v1/content/project/${id}/`);
      const item = adaptProject(data);
      set({ item, isLoading: false });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Не удалось загрузить';
      set({ error: msg, isLoading: false });
    }
  },
}));
