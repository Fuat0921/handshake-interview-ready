import type { CodingChallenge } from '../../types';
import { GOOGLE_CHALLENGES } from './google';
import { APPLE_CHALLENGES } from './apple';
import { NVIDIA_CHALLENGES } from './nvidia';
import { META_CHALLENGES } from './meta';
import { AMAZON_CHALLENGES } from './amazon';
import { MICROSOFT_CHALLENGES } from './microsoft';
import { TESLA_CHALLENGES } from './tesla';
import { OPENAI_CHALLENGES } from './openai';
import { NETFLIX_CHALLENGES } from './netflix';
import { HANDSHAKE_CHALLENGES } from './handshake';

export const ALL_CHALLENGES: CodingChallenge[] = [
  ...GOOGLE_CHALLENGES,
  ...APPLE_CHALLENGES,
  ...NVIDIA_CHALLENGES,
  ...META_CHALLENGES,
  ...AMAZON_CHALLENGES,
  ...MICROSOFT_CHALLENGES,
  ...TESLA_CHALLENGES,
  ...OPENAI_CHALLENGES,
  ...NETFLIX_CHALLENGES,
  ...HANDSHAKE_CHALLENGES,
];

export const CHALLENGE_BY_ID: Record<string, CodingChallenge> = Object.fromEntries(
  ALL_CHALLENGES.map((c) => [c.id, c])
);

export function getChallengesForCompany(companyId: string): CodingChallenge[] {
  return ALL_CHALLENGES.filter((c) => c.companyId === companyId);
}
