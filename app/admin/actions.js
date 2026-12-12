'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { checkPassword, createSessionToken, verifySessionToken, ADMIN_COOKIE_NAME, ADMIN_COOKIE_MAX_AGE } from '../../lib/auth';
import {
  addTeamMember,
  updateTeamMember,
  deleteTeamMember,
  addEvent,
  updateEvent,
  deleteEvent,
  addGalleryItem,
  deleteGalleryItem,
  addCommunity,
  updateCommunity,
  deleteCommunity,
  addActivity,
  updateActivity,
  deleteActivity,
} from '../../lib/content';

// Server actions are public POST endpoints: hiding the forms behind the login
// screen does not protect them. Every mutating action must check the session.
async function requireAdmin() {
  const jar = await cookies();
  if (!verifySessionToken(jar.get(ADMIN_COOKIE_NAME)?.value)) {
    redirect('/admin');
  }
}

// rendered as an href on the public site: only allow plain http(s) links
function cleanUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

// gallery keys are used as lookup keys and in URLs/ids; keep them boring
function cleanGalleryKey(value) {
  const key = String(value || '').trim().toLowerCase();
  if (!key) return null;
  if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(key)) {
    throw new Error('Galeri anahtarı yalnızca küçük harf, rakam ve tire içerebilir.');
  }
  return key;
}

function refresh() {
  revalidatePath('/');
  revalidatePath('/admin');
}

export async function loginAction(formData) {
  const password = formData.get('password');
  if (!checkPassword(password)) {
    redirect('/admin?error=1');
  }
  const jar = await cookies();
  jar.set(ADMIN_COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: ADMIN_COOKIE_MAX_AGE,
    path: '/',
  });
  redirect('/admin');
}

export async function logoutAction() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE_NAME);
  redirect('/admin');
}

export async function addTeamMemberAction(formData) {
  await requireAdmin();
  await addTeamMember({
    name: formData.get('name') || null,
    role: formData.get('role'),
    photoUrl: formData.get('photoUrl') || null,
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function updateTeamMemberAction(formData) {
  await requireAdmin();
  await updateTeamMember(Number(formData.get('id')), {
    name: formData.get('name') || null,
    role: formData.get('role'),
    photoUrl: formData.get('photoUrl') || null,
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteTeamMemberAction(formData) {
  await requireAdmin();
  await deleteTeamMember(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addEventAction(formData) {
  await requireAdmin();
  await addEvent({
    blockNo: formData.get('blockNo'),
    title: formData.get('title'),
    eventType: formData.get('eventType'),
    location: formData.get('location'),
    eventDate: formData.get('eventDate') || null,
    isNext: formData.get('isNext') === 'on',
    galleryKey: cleanGalleryKey(formData.get('galleryKey')),
    highlights: String(formData.get('highlights') || '').trim(),
    registerUrl: cleanUrl(formData.get('registerUrl')),
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function updateEventAction(formData) {
  await requireAdmin();
  await updateEvent(Number(formData.get('id')), {
    blockNo: formData.get('blockNo'),
    title: formData.get('title'),
    eventType: formData.get('eventType'),
    location: formData.get('location'),
    eventDate: formData.get('eventDate') || null,
    isNext: formData.get('isNext') === 'on',
    galleryKey: cleanGalleryKey(formData.get('galleryKey')),
    highlights: String(formData.get('highlights') || '').trim(),
    registerUrl: cleanUrl(formData.get('registerUrl')),
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteEventAction(formData) {
  await requireAdmin();
  await deleteEvent(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addGalleryItemAction(formData) {
  await requireAdmin();
  await addGalleryItem({
    activityKey: cleanGalleryKey(formData.get('activityKey')) || 'hackathon',
    mediaType: formData.get('mediaType'),
    src: formData.get('src'),
    posterSrc: formData.get('posterSrc') || null,
    alt: formData.get('alt') || '',
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteGalleryItemAction(formData) {
  await requireAdmin();
  await deleteGalleryItem(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addCommunityAction(formData) {
  await requireAdmin();
  await addCommunity({
    name: formData.get('name'),
    description: formData.get('description') || '',
    leadName: formData.get('leadName') || null,
    leadPhotoUrl: formData.get('leadPhotoUrl') || null,
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function updateCommunityAction(formData) {
  await requireAdmin();
  await updateCommunity(Number(formData.get('id')), {
    name: formData.get('name'),
    description: formData.get('description') || '',
    leadName: formData.get('leadName') || null,
    leadPhotoUrl: formData.get('leadPhotoUrl') || null,
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteCommunityAction(formData) {
  await requireAdmin();
  await deleteCommunity(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addActivityAction(formData) {
  await requireAdmin();
  await addActivity({
    badge: formData.get('badge') || '',
    title: formData.get('title'),
    description: formData.get('description') || '',
    galleryKey: cleanGalleryKey(formData.get('galleryKey')),
    featured: formData.get('featured') === 'on',
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function updateActivityAction(formData) {
  await requireAdmin();
  await updateActivity(Number(formData.get('id')), {
    badge: formData.get('badge') || '',
    title: formData.get('title'),
    description: formData.get('description') || '',
    galleryKey: cleanGalleryKey(formData.get('galleryKey')),
    featured: formData.get('featured') === 'on',
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteActivityAction(formData) {
  await requireAdmin();
  await deleteActivity(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}
