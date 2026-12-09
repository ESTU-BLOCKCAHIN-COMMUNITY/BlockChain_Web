'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { checkPassword, createSessionToken, ADMIN_COOKIE_NAME, ADMIN_COOKIE_MAX_AGE } from '../../lib/auth';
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
  await deleteTeamMember(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addEventAction(formData) {
  await addEvent({
    blockNo: formData.get('blockNo'),
    title: formData.get('title'),
    eventType: formData.get('eventType'),
    location: formData.get('location'),
    eventDate: formData.get('eventDate') || null,
    isNext: formData.get('isNext') === 'on',
    galleryKey: (formData.get('galleryKey') || '').trim() || null,
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function updateEventAction(formData) {
  await updateEvent(Number(formData.get('id')), {
    blockNo: formData.get('blockNo'),
    title: formData.get('title'),
    eventType: formData.get('eventType'),
    location: formData.get('location'),
    eventDate: formData.get('eventDate') || null,
    isNext: formData.get('isNext') === 'on',
    galleryKey: (formData.get('galleryKey') || '').trim() || null,
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteEventAction(formData) {
  await deleteEvent(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addGalleryItemAction(formData) {
  await addGalleryItem({
    activityKey: formData.get('activityKey') || 'hackathon',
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
  await deleteGalleryItem(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addCommunityAction(formData) {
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
  await deleteCommunity(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}

export async function addActivityAction(formData) {
  await addActivity({
    badge: formData.get('badge') || '',
    title: formData.get('title'),
    description: formData.get('description') || '',
    galleryKey: formData.get('galleryKey') || null,
    featured: formData.get('featured') === 'on',
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function updateActivityAction(formData) {
  await updateActivity(Number(formData.get('id')), {
    badge: formData.get('badge') || '',
    title: formData.get('title'),
    description: formData.get('description') || '',
    galleryKey: formData.get('galleryKey') || null,
    featured: formData.get('featured') === 'on',
    sortOrder: Number(formData.get('sortOrder') || 0),
  });
  refresh();
  redirect('/admin');
}

export async function deleteActivityAction(formData) {
  await deleteActivity(Number(formData.get('id')));
  refresh();
  redirect('/admin');
}
