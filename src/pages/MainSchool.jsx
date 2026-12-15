import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import FirstTaskCard from '../components/FirstTaskCard.jsx'
import PixelSelect from '../components/PixelSelect.jsx'
import { useToast } from '../hooks/useToast.js'

const defaultProfile = {name: '', school:'', className: '', goal: '', }
const MAX_PHOTO_BYTES = 5 * 1024 * 1024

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

function MainSchool({ onBack }) {
  const [profile, setProfile] = useState(getInitialProfile)
  const [savedProfile, setSavedProfile] = useState(getInitialProfile)
  const [photoUrl, setPhotoUrl] = useState('')
  const fileInputRef = useRef(null)
  const { showToast } = useToast()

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
     <div className="pixel-location-body grid items-start gap-4 md:grid-cols-[minmax(220px,0.8fr)_minmax(380px,1.2fr)] md:gap-6">
      <div className="grid gap-3">
       <div className="grid gap-2">
        <p className="pixel-kicker">Profile</p>
        <h1 className="pixel-title m-0">Main School</h1>
       </div>
       <FirstTaskCard title={hasSavedProfile ? 'Your profile is ready' : 'Set up your profile'}
        instruction={hasSavedProfile ? 'Your profile is ready.' : 'Enter your name and class, then save.'} />
       <AnimatePresence>
        {hasSavedProfile && (
         <motion.div
          key="saved-welcome"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="pixel-info grid gap-1.5 border-l-5 border-l-[#4f9e56] bg-[#f4faef]"
         >
          <strong>Welcome back, {savedProfile.name}{savedProfile.school ? ` from ${savedProfile.school}` : ''}!</strong>
          <span className="text-[0.88rem] leading-[1.45] text-[#52627d]">Class {savedProfile.className}{savedProfile.goal ? ` · Goal: ${savedProfile.goal}` : ''}</span>
         </motion.div>
        )}
       </AnimatePresence>
      </div>

     <form className="pixel-panel grid gap-4 p-3.5 sm:p-6" onSubmit={saveProfile}>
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
        <div className="flex items-center gap-4 border-b border-[#d7deea] pb-4">
         <div className="grid size-[72px] flex-none place-items-center overflow-hidden rounded-[3px] border-2 border-[#1c2b4a] bg-[#ffd23f] text-xl font-extrabold" aria-label="Profile photo preview">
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
           {photoUrl && <button className="game-button font-bold" type="button" onClick={removePhoto}>Remove</button>}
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
     </div>
    </section>
   </main>
  )
}

export default MainSchool
