import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, ClipboardList, Code2, Gamepad2, Trash2, Trophy } from 'lucide-react'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import { CampusEmblem } from '../components/CampusScenes.jsx'
import FirstTaskCard from '../components/FirstTaskCard.jsx'
import PixelSelect from '../components/PixelSelect.jsx'
import { useToast } from '../hooks/useToast.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

const defaultProfile = {name: '', school:'', className: '', goal: '', }
const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const destinations = [
  { title: 'Library', description: 'Open lessons and notes.', path: '/library', Icon: BookOpen },
  { title: 'Computer Laboratory', description: 'Try hands-on coding practice.', path: '/computer-lab', Icon: Code2 },
  { title: 'Examination Hall', description: 'Practice with questions.', path: '/examination-hall', Icon: ClipboardList },
  { title: 'Playground', description: 'Play a learning game.', path: '/playground', Icon: Gamepad2 },
  { title: 'Achievement Hall', description: 'See your progress and badges.', path: '/achievement-hall', Icon: Trophy },
]

function getInitialProfile() {
  try {
    const savedProfile = window.localStorage.getItem('main-school-profile')
    if (!savedProfile) return defaultProfile

    const parsed = JSON.parse(savedProfile)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return defaultProfile

    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      school: typeof parsed.school === 'string' ? parsed.school : '',
      className: ['7', '8', '9', '10'].includes(String(parsed.className)) ? String(parsed.className) : '',
      goal: typeof parsed.goal === 'string' ? parsed.goal : '',
    }
  } catch {
    return defaultProfile
  }
}

function MainSchool({ onBack, onNavigate }) {
  const [savedProfile, setSavedProfile] = useState(getInitialProfile)
  const [profile, setProfile] = useState(savedProfile)
  const [isEditing, setIsEditing] = useState(() => !(savedProfile.name && savedProfile.className))
  const [photoUrl, setPhotoUrl] = useState('')
  const fileInputRef = useRef(null)
  const { showToast } = useToast()

  useDocumentMeta({
    title: 'Main School — Student Profile | Sikailok Academy',
    description: 'Set up your Sikailok Academy student profile, pick your class and learning goal, and jump to lessons, coding labs, exams, and achievements.',
  })

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl)
    }
  }, [photoUrl])

  const updateProfile = (event) => {
    const { name, value } = event.target
    setProfile((current) => ({ ...current, [name]: value }))
  }

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      showToast({ kind: 'error', title: 'Invalid photo', message: 'Please choose an image file.' })
      event.target.value = ''
      return
    }

    if (file.size > MAX_PHOTO_BYTES) {
      showToast({ kind: 'error', title: 'Photo too large', message: 'Please choose an image smaller than 5 MB.' })
      event.target.value = ''
      return
    }

    if (photoUrl) URL.revokeObjectURL(photoUrl)
    setPhotoUrl(URL.createObjectURL(file))
    showToast({ kind: 'info', title: 'Photo updated', message: 'Your profile photo preview has been updated.' })
  }

  const removePhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    setPhotoUrl('')
    if (fileInputRef.current) fileInputRef.current.value = ''
    showToast({ kind: 'info', title: 'Photo removed', message: 'Profile photo cleared.' })
  }

  const updateSchool = (event) => {
    const { value } = event.target
    setProfile((current) => ({ ...current, school: value }))
  }

  const saveProfile = (event) => {
    event.preventDefault()
    const cleanedProfile = {
      name: profile.name.trim(),
      school: profile.school.trim(),
      className: profile.className,
      goal: profile.goal.trim(),
    }

    if (!cleanedProfile.name || !cleanedProfile.className) {
      showToast({ kind: 'error', title: 'Missing details', message: 'Enter your name and choose your class.' })
      return
    }

    setProfile(cleanedProfile)
    try {
      window.localStorage.setItem('main-school-profile', JSON.stringify(cleanedProfile))
      setSavedProfile(cleanedProfile)
      setIsEditing(false)
      showToast({ kind: 'success', title: 'Profile saved', message: 'Your learning profile was saved.' })
    } catch {
      showToast({ kind: 'error', title: 'Could not save', message: 'Your profile could not be saved. Please try again.' })
    }
  }

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((namePart) => namePart[0].toUpperCase())
    .join('')

  const hasSavedProfile = Boolean(savedProfile.name && savedProfile.className)

  return (
   <main className="pixel-page">
    <CampusPageHeader onBack={onBack} />

    <section className="pixel-page-content max-w-[1000px]">
     <div className={`pixel-location-body grid items-start gap-4 ${isEditing ? 'md:grid-cols-[minmax(220px,0.8fr)_minmax(380px,1.2fr)] md:gap-6' : ''}`}>
      {!isEditing ? (
       <div className="grid gap-5">
        <div className="grid gap-3">
         <div className="flex items-center gap-4">
          <CampusEmblem variant="main-school" />
          <div className="min-w-0">
           <p className="pixel-kicker">Profile</p>
           <h1 className="pixel-title m-0">Main School</h1>
          </div>
         </div>
         <div className="pixel-info grid gap-1.5">
          <strong>Profile saved for {savedProfile.name}{savedProfile.school ? ` · ${savedProfile.school}` : ''}</strong>
          <span className="text-[0.88rem] leading-[1.45] text-[#52627d]">Class {savedProfile.className}{savedProfile.goal ? ` · Goal: ${savedProfile.goal}` : ''}</span>
          <span className="text-sm text-[#52627d]">This profile is saved on this device.</span>
         </div>
        </div>

        <section className="grid gap-3" aria-labelledby="next-destination-heading">
         <h2 id="next-destination-heading" className="m-0 text-lg font-extrabold">Where would you like to go next?</h2>
         <div className="pixel-activity-choices" role="group" aria-label="Choose your next destination">
          {destinations.map(({ title, description, path, Icon }) => (
           <button key={path} className="pixel-activity-choice" type="button" onClick={() => onNavigate(path)}>
            <span className="pixel-activity-icon"><Icon aria-hidden="true" size={19} /></span>
            <span className="grid min-w-0 gap-1">
             <strong>{title}</strong>
             <span className="text-sm font-normal text-[#52627d]">{description}</span>
            </span>
            <ArrowRight className="ml-auto mt-1 shrink-0" aria-hidden="true" size={16} />
           </button>
          ))}
         </div>
        </section>

        <button className="game-button justify-self-start" type="button" onClick={() => {
          setProfile(savedProfile)
          setIsEditing(true)
        }}>Edit profile</button>
       </div>
      ) : (
       <>
        <div className="grid gap-3">
         <div className="flex items-center gap-3.5">
          <CampusEmblem variant="main-school" size="sm" />
          <div className="min-w-0">
           <p className="pixel-kicker">Profile</p>
           <h1 className="pixel-title m-0">Main School</h1>
          </div>
         </div>
         <FirstTaskCard title={hasSavedProfile ? 'Update your profile' : 'Set up your profile'}
          instruction="Enter your name and class, then save." />
         {hasSavedProfile && (
          <button className="game-button justify-self-start" type="button" onClick={() => setIsEditing(false)}>Cancel editing</button>
         )}
        </div>

     <form className="grid min-w-0 content-start gap-4" onSubmit={saveProfile}>
      <div className="grid gap-[7px]">
       <label className="font-extrabold" htmlFor="student-name">Full name</label>
       <input className="pixel-field" id="student-name" name="name" type="text" value={profile.name} onChange={updateProfile} placeholder="Enter your name" autoComplete="name" required />
      </div>

      <div className="grid gap-[7px]">
       <label className="font-extrabold" htmlFor="student-class">Class</label>
       <PixelSelect id="student-class" label="Class" value={profile.className} required onChange={(className) => setProfile((current) => ({ ...current, className }))}
        options={[
         { value: '', label: 'Select your class' },
         { value: '7', label: 'Class 7' },
         { value: '8', label: 'Class 8' },
         { value: '9', label: 'Class 9' },
         { value: '10', label: 'Class 10' },
        ]}
       />
      </div>

      <details className="pixel-disclosure">
       <summary>Optional profile details</summary>
       <div className="mt-3 grid gap-4">
        <div className="flex flex-wrap items-center gap-3 border-b border-[#d7deea] pb-4 sm:gap-4">
         <div className="grid size-16 flex-none place-items-center overflow-hidden rounded-[3px] border-2 border-[#1c2b4a] bg-[#ffd23f] text-xl font-extrabold sm:size-[72px]" aria-label="Profile photo preview">
          {photoUrl ? (
           <img className="size-full object-cover" src={photoUrl} alt="Selected profile" />
          ) : (
           <span>{initials || '?'}</span>
          )}
         </div>
         <div className="grid gap-1">
          <strong>Profile photo</strong>
          <div className="mt-1 flex flex-wrap gap-2">
           <label className="game-button cursor-pointer font-bold" htmlFor="profile-photo">{photoUrl ? 'Change photo' : 'Upload photo'}</label>
           {photoUrl && (
            <button className="game-button game-button-icon" type="button" onClick={removePhoto} aria-label="Remove profile photo" title="Remove profile photo">
             <Trash2 size={16} aria-hidden="true" />
            </button>
           )}
          </div>
          <input ref={fileInputRef} id="profile-photo" className="sr-only" type="file" accept="image/*" onChange={handlePhotoChange} />
         </div>
        </div>

        <div className="grid gap-[7px]">
         <label className="font-extrabold" htmlFor="student-school">School</label>
         <input className="pixel-field" id="student-school" name="school" value={profile.school} onChange={updateSchool} placeholder="Enter your school name" />
        </div>

        <div className="grid gap-[7px]">
         <label className="font-extrabold" htmlFor="student-goal">Your goal</label>
         <textarea className="pixel-field min-h-[100px] resize-y" id="student-goal" name="goal" value={profile.goal} onChange={updateProfile} placeholder="What do you want to achieve?" rows="4" />
        </div>
       </div>
      </details>

      <button className="game-button-primary justify-self-start" type="submit">Save profile</button>
     </form>
       </>
      )}
     </div>
    </section>
   </main>
  )
}

export default MainSchool