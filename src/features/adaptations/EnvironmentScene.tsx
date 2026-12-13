import type { EnvironmentId } from './environmentData';
import { AnimalIllustration } from './AnimalIllustration';
import { animals } from './animalData';
export function EnvironmentScene({ environment }: { environment?: EnvironmentId }) {
  const ids = environment === 'aerian' ? ['swallow', 'butterfly', 'eagle'] : environment === 'terestru' ? ['cheetah', 'rabbit', 'snail'] : environment === 'acvatic' ? ['dolphin', 'sea-turtle', 'jellyfish'] : ['swallow', 'kangaroo', 'dolphin'];
  return <div className={`adaptations-scene ${environment || 'overview'}`} aria-hidden="true">
    <svg viewBox="0 0 600 420" preserveAspectRatio="none"><rect width="600" height="420" fill="#D9F0FC"/><circle cx="470" cy="69" r="39" fill="#F7C1D6"/>
      <g fill="white" opacity=".8"><path d="M42 75Q40 49 67 52Q82 22 107 53Q145 43 149 77Z"/><path d="M327 132Q320 110 348 106Q365 77 386 111Q419 102 425 133Z"/></g>
      <path d="M0 235Q99 129 230 215Q377 132 600 207V420H0Z" fill="#C3D7B3"/><path d="M0 248Q199 195 324 256T600 232V420H0Z" fill="#E5EBCD"/>
      <path d="M0 300Q122 270 265 307T600 287V420H0Z" fill="#91CEF3"/><path d="M0 342Q122 312 265 349T600 329V420H0Z" fill="#6EB2DB"/>
      <g fill="none" stroke="#EAF7FF" strokeWidth="3" opacity=".8"><circle cx="70" cy="366" r="9"/><circle cx="86" cy="342" r="5"/><circle cx="526" cy="374" r="13"/><path d="M276 364q35-14 66 0M171 396q35-14 66 0"/></g>
      <path d="M43 280V204M15 225L43 175 71 225ZM22 202L43 157 64 202Z" fill="#9ABA9C" stroke="#6B927D" strokeWidth="3"/>
    </svg>
    {ids.map((id, i) => <div key={id} className={`adaptations-scene-animal animal-${i}`}><AnimalIllustration animal={animals.find(a => a.id === id)!} decorative/></div>)}
  </div>;
}
