import { AxisResults } from "../screens/Quiz";
import { supabase } from "./supabase";

export const recordAnswer = async (
  sessionId: string,
  questionId: number,
  axisType: number,
  value: number,
  mode: 'normal' | 'rapid'
): Promise<void> => {
  const { error } = await supabase.from('quiz_answers').insert({
    session_id: sessionId,
    question_id: questionId,
    axis_type: axisType,
    value,
    mode,
  });

  if (error) {
    console.error('Error recording answer:', error);
  }
};

const generateShortId = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const encodeResults = (results: AxisResults): string => {
  const encoded = btoa(JSON.stringify(results));
  return encoded;
};

export const decodeResults = (encoded: string): AxisResults | null => {
  try {
    const decoded = JSON.parse(atob(encoded));
    return decoded;
  } catch {
    return null;
  }
};

export const saveResultsToDatabase = async (results: AxisResults): Promise<string | null> => {
  try {
    const resultId = generateShortId();

    const { error } = await supabase
      .from('quiz_results')
      .insert({
        id: resultId,
        results_data: results,
      });

    if (error) {
      console.error('Error saving results:', error);
      return null;
    }

    return resultId;
  } catch (error) {
    console.error('Error saving results:', error);
    return null;
  }
};

export const getResultsById = async (resultId: string): Promise<AxisResults | null> => {
  try {
    const { data, error } = await supabase
      .from('quiz_results')
      .select('results_data')
      .eq('id', resultId)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return data.results_data as AxisResults;
  } catch {
    return null;
  }
};

export const generateShareUrl = (results: AxisResults): string => {
  const encoded = encodeResults(results);
  const baseUrl = window.location.origin + window.location.pathname;
  return `${baseUrl}?results=${encoded}`;
};

export const generateDatabaseShareUrl = (resultId: string): string => {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  return `${supabaseUrl}/functions/v1/results-page/${resultId}`;
};

export const getResultsFromUrl = (): AxisResults | null => {
  const params = new URLSearchParams(window.location.search);

  const resultId = params.get('r');
  if (resultId) {
    return null;
  }

  const encoded = params.get('results');
  if (!encoded) {
    return null;
  }

  return decodeResults(encoded);
};

export const shareOnX = async (results: AxisResults): Promise<void> => {
  const resultId = await saveResultsToDatabase(results);

  let shareUrl: string;
  if (resultId) {
    shareUrl = `${window.location.origin}?r=${resultId}`;
  } else {
    shareUrl = generateShareUrl(results);
  }

  const text = `Mon résultat sur #Footballitique👇\n${shareUrl}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&via=footballitique`;
  window.open(twitterUrl, '_blank', 'width=550,height=420');
};

export const copyToClipboard = async (results: AxisResults): Promise<boolean> => {
  const resultId = await saveResultsToDatabase(results);

  let shareUrl: string;
  if (resultId) {
    shareUrl = generateDatabaseShareUrl(resultId);
  } else {
    shareUrl = generateShareUrl(results);
  }

  try {
    await navigator.clipboard.writeText(shareUrl);
    return true;
  } catch {
    return false;
  }
};

