// v2 - admin + user routes

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://rspf-backend.onrender.com";

function getEducationReadToken() {
  return localStorage.getItem("rpsf_login_role") === "user"
    ? localStorage.getItem("rpsf_user_token")
    : localStorage.getItem("rpsf_login_token");
}

// ==================== ADMIN AUTH ====================

export async function adminLogin(email, password) {
  const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Login failed. Please try again.");
  }

  return data;
}

export async function adminRegister(name, email, password) {
  const response = await fetch(`${API_BASE_URL}/api/admin/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Registration failed.");
  }

  return data;
}

export async function getProfile() {
  const token = localStorage.getItem("rpsf_login_token");

  const response = await fetch(`${API_BASE_URL}/api/profile`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch profile.");
  }

  return data;
}

// ==================== BIO DATA (ADMIN) ====================

export async function createBioData(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to submit.");
  return result;
}

export async function getAllUsers() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load users.");
  return data;
}

export async function getUnverifiedUsers() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/unverified`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load users.");
  return data;
}

export async function getVerifiedUsers() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/verified`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load users.");
  return data;
}

export async function getUserById(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load user.");
  return data;
}

export async function updateUser(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update.");
  return data;
}

export async function acceptUser(id, classId) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/accept`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ classId }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to accept.");
  return data;
}

export async function issueUserCredentials(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/issue-credentials`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to issue ID");
  return data;
}

export async function generateUserRollNumber(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/users/${id}/generate-roll-number`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(data.message || "Failed to generate roll number");
  return data;
}

export async function assignUserEnrollmentNumber(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/users/${id}/assign-enrollment-number`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Failed to assign enrollment number");
  }
  return data;
}

export async function blockUser(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/block`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to block.");
  return data;
}

export async function deleteUser(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/users/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete.");
  return data;
}

export async function getStats() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load stats.");
  return data;
}

// ==================== USER AUTH ====================

export async function userLogin(loginId, password) {
  const response = await fetch(`${API_BASE_URL}/api/user/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ loginId, phone: loginId, password }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data;
}

// ==================== USER PROFILE ====================

export async function getUserProfile() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load profile");
  return data;
}

export async function updateUserProfile(updates) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update profile");
  return data;
}

export async function changeUserPassword(
  currentPassword,
  newPassword,
  confirmPassword,
) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/change-password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to change password");
  if (data.token) localStorage.setItem("rpsf_user_token", data.token);
  return data;
}

// ==================== EVENTS ====================

export async function createEvent(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create event");
  return result;
}

export async function getAllEvents() {
  const res = await fetch(`${API_BASE_URL}/api/events`);
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load events");
  return data;
}

export async function updateEvent(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/events/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update event");
  return data;
}

export async function deleteEvent(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/events/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== NEWS ====================

export async function createNews(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/news`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create news");
  return result;
}

export async function getAllNews() {
  const res = await fetch(`${API_BASE_URL}/api/news`);
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load news");
  return data;
}

export async function updateNews(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/news/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update news");
  return data;
}

export async function deleteNews(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/news/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== GALLERY ====================

export async function createGalleryImage(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to add image");
  return result;
}

export async function getAllGalleryImages() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load gallery");
  return data;
}

export async function getGalleryFolders() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/folders`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (res.status === 404) {
    throw new Error(
      "Gallery folder API is not available on the configured backend. Deploy the latest backend changes.",
    );
  }
  if (!res.ok)
    throw new Error(data.message || "Failed to load gallery folders");
  return data;
}

export async function createGalleryFolder(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/folders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (res.status === 404) {
    throw new Error(
      "Gallery folder API is not available on the configured backend. Deploy the latest backend changes.",
    );
  }
  if (!res.ok) throw new Error(result.message || "Failed to create folder");
  return result;
}

export async function updateGalleryFolder(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/folders/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to update folder");
  return result;
}

export async function deleteGalleryFolder(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/folders/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to delete folder");
  return result;
}

export async function getGalleryBin() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/bin`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 404) {
    throw new Error(
      "Gallery Bin API is missing on the connected backend. Deploy or restart the latest backend.",
    );
  }
  if (!res.ok) {
    const message =
      data.message || `Failed to load gallery bin (HTTP ${res.status})`;
    throw new Error(data.error ? `${message}: ${data.error}` : message);
  }
  return data;
}

export async function restoreGalleryImage(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/${id}/restore`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to restore image");
  return data;
}

export async function restoreGalleryFolder(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/folders/${id}/restore`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to restore folder");
  return data;
}

export async function permanentlyDeleteGalleryImage(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/${id}/permanent`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 404) {
    throw new Error(
      "Permanent-delete API is missing on the connected backend. Deploy or restart the latest backend.",
    );
  }
  if (!res.ok) {
    const message =
      data.message || `Failed to permanently delete photo (HTTP ${res.status})`;
    throw new Error(data.error ? `${message}: ${data.error}` : message);
  }
  return data;
}

export async function permanentlyDeleteGalleryFolder(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/gallery/folders/${id}/permanent`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (res.status === 404) {
    throw new Error(
      "Permanent-delete API is missing on the connected backend. Deploy or restart the latest backend.",
    );
  }
  if (!res.ok) {
    const message =
      data.message ||
      `Failed to permanently delete folder (HTTP ${res.status})`;
    throw new Error(data.error ? `${message}: ${data.error}` : message);
  }
  return data;
}

export async function updateGalleryImage(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to update image");
  return result;
}

export async function deleteGalleryImage(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/gallery/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

export async function getPublishedGalleryImages() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/gallery`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok)
    throw new Error(data.message || "Failed to load published gallery");
  return data;
}

// ==================== PUBLIC REGISTRATION ====================

export async function publicRegister(data) {
  const res = await fetch(`${API_BASE_URL}/api/public/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Registration failed");
  return result;
}

// ==================== COURSES ====================

export async function createCourse(name, classIds = []) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, classIds }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to create course");
  return data;
}

export async function getAllCourses() {
  const token = getEducationReadToken();
  const res = await fetch(`${API_BASE_URL}/api/education/courses`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load courses");
  return data;
}

export async function updateCourse(id, name, classIds = []) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/courses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, classIds }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update course");
  return data;
}

export async function deleteCourse(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/courses/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== TRAINING CLASSES ====================

export async function getTrainingClasses() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/classes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load classes");
  return data;
}

export async function createTrainingClass(name) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/classes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to create class");
  return data;
}

export async function updateTrainingClass(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/classes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update class");
  return data;
}

// ==================== SUBJECTS ====================

export async function createSubject(name, courseId) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/subjects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, courseId }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to create subject");
  return data;
}

export async function getAllSubjects(courseId) {
  const token = getEducationReadToken();
  const url = courseId
    ? `${API_BASE_URL}/api/education/subjects?courseId=${courseId}`
    : `${API_BASE_URL}/api/education/subjects`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load subjects");
  return data;
}

export async function updateSubject(id, name, courseId) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/subjects/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, courseId }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update subject");
  return data;
}

export async function deleteSubject(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/subjects/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== LESSONS ====================

function lessonRequest({ pdfUrl, ...fields }, token) {
  const headers = { Authorization: `Bearer ${token}` };
  if (pdfUrl instanceof File) {
    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) body.append(key, value);
    body.append("pdf", pdfUrl);
    return { headers, body };
  }
  // Omit an unchanged attachment when editing lesson text.
  if (pdfUrl !== true) fields.pdfUrl = pdfUrl;
  headers["Content-Type"] = "application/json";
  return { headers, body: JSON.stringify(fields) };
}

export async function downloadLessonPdf(id, filename) {
  const response = await fetch(`${API_BASE_URL}/api/education/lessons/${id}/pdf`, {
    headers: { Authorization: `Bearer ${getEducationReadToken()}` },
  });
  if (!response.ok) throw new Error("Failed to download lesson PDF");
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export async function createLesson(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/lessons`, {
    method: "POST",
    ...lessonRequest(data, token),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create lesson");
  return result;
}

export async function getAllLessons(courseId, subjectId) {
  const token = getEducationReadToken();
  let url = `${API_BASE_URL}/api/education/lessons`;
  const params = [];
  if (courseId) params.push(`courseId=${courseId}`);
  if (subjectId) params.push(`subjectId=${subjectId}`);
  if (params.length) url += `?${params.join("&")}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load lessons");
  return data;
}

export async function updateLesson(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/lessons/${id}`, {
    method: "PUT",
    ...lessonRequest(updates, token),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update lesson");
  return data;
}

export async function deleteLesson(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/lessons/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== EXAM QUESTIONS ====================

export async function createQuestion(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exam/questions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create question");
  return result;
}

export async function getAllQuestions(filters = {}) {
  const token = getEducationReadToken();
  let url = `${API_BASE_URL}/api/education/exam/questions`;
  const params = [];
  if (filters.courseId) params.push(`courseId=${filters.courseId}`);
  if (filters.classId) params.push(`classId=${filters.classId}`);
  if (filters.subjectId) params.push(`subjectId=${filters.subjectId}`);
  if (filters.type) params.push(`type=${filters.type}`);
  if (params.length) url += `?${params.join("&")}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load questions");
  return data;
}

export async function updateQuestion(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/education/exam/questions/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update question");
  return data;
}

export async function deleteQuestion(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/education/exam/questions/${id}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== EXAM RESULTS ====================

export async function submitExam(data) {
  const token =
    localStorage.getItem("rpsf_login_token") ||
    localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exam/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to submit exam");
  return result;
}

export async function getAllResults(filters = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  let url = `${API_BASE_URL}/api/education/exam/results`;
  const params = [];
  if (filters.userId) params.push(`userId=${filters.userId}`);
  if (filters.courseId) params.push(`courseId=${filters.courseId}`);
  if (filters.status) params.push(`status=${filters.status}`);
  if (filters.isPrinted !== undefined)
    params.push(`isPrinted=${filters.isPrinted}`);
  if (params.length) url += `?${params.join("&")}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load results");
  return data;
}

export async function getResultById(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exam/results/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load result");
  return data;
}

export async function updateResult(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exam/results/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update result");
  return data;
}

export async function deleteResult(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exam/results/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== SUPPORT TICKETS ====================

export async function createTicket(userId, question) {
  const token =
    localStorage.getItem("rpsf_login_token") ||
    localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/support/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ userId, question }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to create ticket");
  return data;
}

export async function getAllTickets(filters = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  let url = `${API_BASE_URL}/api/support/tickets`;
  const params = [];
  if (filters.status) params.push(`status=${filters.status}`);
  if (filters.userId) params.push(`userId=${filters.userId}`);
  if (params.length) url += `?${params.join("&")}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load tickets");
  return data;
}

export async function replyTicket(id, answer) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/support/tickets/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ answer }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to reply");
  return data;
}

export async function deleteTicket(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/support/tickets/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete");
  return data;
}

// ==================== CONTACT DETAILS ====================

export async function getContactDetails() {
  const res = await fetch(`${API_BASE_URL}/api/contact/details`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load contact");
  return data;
}

export async function updateContactDetails(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/contact/details`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to save contact");
  return result;
}
// ==================== USER EXAMS ====================

export async function getUserExams() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/exams`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load exams");
  return data;
}

export async function getUserExamById(id) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/exams/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load exam");
  return data;
}

export async function submitUserExam(id, answers) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/exams/${id}/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ answers }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to submit exam");
  return data;
}

export async function getUserExamRegistrationForms() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/exam-registrations`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Failed to load exam registration forms");
  }
  return data;
}

export async function submitUserExamRegistration(examId, otherDetails) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(
    `${API_BASE_URL}/api/user/exams/${examId}/registration`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ otherDetails }),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to submit registration");
  return data;
}

// ==================== USER RESULTS ====================

export async function getMyResults() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/results`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load results");
  return data;
}

export async function getMyResultById(id) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/results/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load result");
  return data;
}

// ==================== USER DASHBOARD ====================

export async function getUserDashboardStats() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/dashboard/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load stats");
  return data;
}

// ==================== USER TICKETS ====================

export async function getMyTickets() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/tickets`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load tickets");
  return data;
}

export async function createUserTicket(question) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ question }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to create ticket");
  return data;
}

// ==================== ADMIN EXAMS ====================

export async function createExam(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exams`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create exam");
  return result;
}

export async function getAdminExams(filters = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  let url = `${API_BASE_URL}/api/education/exams`;
  const params = [];
  if (filters.courseId) params.push(`courseId=${filters.courseId}`);
  if (filters.subjectId) params.push(`subjectId=${filters.subjectId}`);
  if (params.length) url += `?${params.join("&")}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load exams");
  return data;
}

export async function getAdminRollList(filters = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  const res = await fetch(
    `${API_BASE_URL}/api/admin/roll-list${query ? `?${query}` : ""}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to generate roll list");
  return data;
}

export async function getAdminExamById(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exams/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load exam");
  return data;
}

export async function updateExam(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exams/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update exam");
  return data;
}

export async function getAdminExamRegistrations({
  examId = "",
  status = "",
} = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  const params = new URLSearchParams();
  if (examId) params.set("examId", examId);
  if (status) params.set("status", status);
  const query = params.toString();
  const res = await fetch(
    `${API_BASE_URL}/api/education/exam-registrations${query ? `?${query}` : ""}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load registrations");
  return data;
}

export async function reviewAdminExamRegistration(id, status, adminNote = "") {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/education/exam-registrations/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, adminNote }),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to review registration");
  return data;
}

export async function bulkApproveExamRegistrations(ids) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/education/exam-registrations/bulk-approve`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ids }),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(data.message || "Failed to approve registrations");
  return data;
}

export async function deleteExam(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/education/exams/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete exam");
  return data;
}

export async function attachQuestionsToExam(examId, questionIds) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/education/exams/${examId}/questions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ questionIds }),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to attach questions");
  return data;
}

export async function submitReattemptRequest(examId, reason) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(
    `${API_BASE_URL}/api/user/exams/${examId}/reattempt-request`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ reason }),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to submit request");
  return data;
}

export async function getMyReattemptRequests() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/reattempt-requests`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load requests");
  return data;
}

export async function getAdminReattemptRequests(status) {
  const token = localStorage.getItem("rpsf_login_token");
  let url = `${API_BASE_URL}/api/admin/reattempt-requests`;
  if (status) url += `?status=${encodeURIComponent(status)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res
    .json()
    .catch(() => ({ message: "Invalid server response" }));
  if (!res.ok) {
    throw new Error(data.message || "Failed to load reattempt requests");
  }
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.requests)) return data.requests;
  if (Array.isArray(data.data)) return data.data;
  return [];
}

export async function respondToReattemptRequest(id, status, adminNote) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(
    `${API_BASE_URL}/api/admin/reattempt-requests/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, adminNote }),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to respond");
  return data;
}

// ==================== COURSE PROFORMA ====================

export async function createCourseProforma(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/course-proforma`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create record");
  return result;
}

export async function getAllCourseProforma() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/course-proforma`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load records");
  return data;
}

export async function updateCourseProforma(id, updates) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/course-proforma/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to update record");
  return data;
}

export async function deleteCourseProforma(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/course-proforma/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete record");
  return data;
}

// ==================== CERTIFICATES ====================

export async function numberMissingCertificates(training) {
  const path = training ? "training-certificates" : "certificates";
  const res = await fetch(`${API_BASE_URL}/api/${path}/number-missing`, {
    method: "POST",
    headers: { Authorization: `Bearer ${localStorage.getItem("rpsf_login_token")}` },
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.message || "Could not number certificates");
  return result.numbered;
}

export async function createCertificate(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/certificates`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(result.message || "Failed to create certificate");
  return result;
}

export async function getAllCertificates() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/certificates`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load certificates");
  return data;
}

export async function getCertificateById(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/certificates/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load certificate");
  return data;
}

export async function deleteCertificate(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/certificates/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete certificate");
  return data;
}

// ==================== TRAINING CERTIFICATES ====================

export async function createTrainingCertificate(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/training-certificates`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(result.message || "Failed to create certificate");
  return result;
}

export async function getAllTrainingCertificates() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/training-certificates`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load certificates");
  return data;
}

export async function getTrainingCertificateById(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/training-certificates/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load certificate");
  return data;
}

export async function deleteTrainingCertificate(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/training-certificates/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete certificate");
  return data;
}

// ==================== TRANSLATE ====================

export async function translateText(text, target = "hi") {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/translate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ text, target }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data.message || `Translation failed (HTTP ${res.status})`;
    throw new Error(data.error ? `${message}: ${data.error}` : message);
  }
  if (typeof data.translated !== "string" || !data.translated.trim()) {
    throw new Error("Translation service returned an empty result");
  }
  return data.translated;
}

export async function bulkCreateTrainingCertificates(payload) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/training-certificates/bulk`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Bulk create failed");
  return data;
}

// ==================== FEEDBACK ====================

export async function createFeedback(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/feedback`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to submit feedback");
  return result;
}

export async function getAllFeedback() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/feedback`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load feedback");
  return data;
}

export async function getFeedbackById(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/feedback/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load feedback");
  return data;
}

export async function deleteFeedback(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/feedback/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete feedback");
  return data;
}

export async function updateFeedbackAdmin(id, data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/feedback/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to update feedback");
  return result;
}

// ==================== USER FEEDBACK ====================

export async function createUserFeedback(data) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/feedback`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to submit feedback");
  return result;
}

export async function getMyFeedback() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/feedback`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load feedback");
  return data;
}

export async function updateMyFeedback(id, data) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/feedback/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to update feedback");
  return result;
}

export async function getAdminDashboard() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/admin/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to load dashboard");
  return data;
}

export async function bulkCreateCertificates(payload) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/certificates/bulk`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Bulk create failed");
  return data;
}

// ==================== GUEST LECTURES ====================

export async function createGuestLecture(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/guest-lectures`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to create lecture");
  return result;
}

export async function getAllGuestLectures() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/guest-lectures`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.message || "Failed to load lectures");
  return data;
}

export async function updateGuestLecture(id, data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/guest-lectures/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message || "Failed to update lecture");
  return result;
}

export async function deleteGuestLecture(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/guest-lectures/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to delete lecture");
  return data;
}

// ==================== FACULTY MEMBERS ====================

export async function createFacultyMember(data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/faculty-members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(result.message || "Failed to add faculty member");
  return result;
}

export async function getAllFacultyMembers() {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/faculty-members`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => []);
  if (!res.ok)
    throw new Error(data.message || "Failed to load faculty members");
  return data;
}

export async function updateFacultyMember(id, data) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/faculty-members/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(result.message || "Failed to update faculty member");
  return result;
}

export async function deleteFacultyMember(id) {
  const token = localStorage.getItem("rpsf_login_token");
  const res = await fetch(`${API_BASE_URL}/api/faculty-members/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(data.message || "Failed to delete faculty member");
  return data;
}

// ===== Attendance =====
async function attendanceRequest(path, options = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  const headers = { Authorization: `Bearer ${token}` };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    ...options,
    headers,
    ...(options.body !== undefined
      ? { body: JSON.stringify(options.body) }
      : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Attendance request failed");
  }
  return data;
}

function attendanceQuery(params = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, String(value));
    }
  }
  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

export async function getAttendanceSheet(params = {}) {
  return attendanceRequest(`/attendance/sheet${attendanceQuery(params)}`);
}

export async function saveAttendance(payload) {
  return attendanceRequest("/attendance", { method: "POST", body: payload });
}

export async function updateAttendance(id, payload) {
  return attendanceRequest(`/attendance/${id}`, {
    method: "PUT",
    body: payload,
  });
}

export async function getAttendanceList(params = {}) {
  return attendanceRequest(`/attendance${attendanceQuery(params)}`);
}

export async function getMonthlyAttendanceReport(params = {}) {
  return attendanceRequest(
    `/attendance/report/monthly${attendanceQuery(params)}`,
  );
}

export async function getAttendancePercentageReport(params = {}) {
  return attendanceRequest(
    `/attendance/report/percentage${attendanceQuery(params)}`,
  );
}

export async function getMyAttendance() {
  // Tumhare project mein token kaise nikalta hai, wo line waisi hi rakhna
  const token =
    localStorage.getItem("rpsf_user_token") || localStorage.getItem("token");
  const response = await fetch(`${API_BASE_URL}/api/user/attendance`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch attendance");
  }
  return data;
}

// ===== Documents =====
export async function getMyDocuments() {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/documents`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to fetch documents");
  return data;
}

export async function uploadMyDocuments(formData) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/documents`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Upload failed");
  return data;
}

export async function deleteMyDocument(docId) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/documents/${docId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Delete failed");
  return data;
}

export async function fetchMyDocumentBlob(docId) {
  const token = localStorage.getItem("rpsf_user_token");
  const res = await fetch(`${API_BASE_URL}/api/user/documents/${docId}/file`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Failed to open document");
  }
  return await res.blob();
}

export async function getTraineeDocuments(userId) {
  const token = localStorage.getItem("rpsf_login_token");
  if (!token) throw new Error("Admin session required. Please sign in again.");
  const res = await fetch(
    `${API_BASE_URL}/api/admin/users/${userId}/documents`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to fetch documents");
  return data;
}

export async function fetchTraineeDocumentBlob(userId, docId) {
  const token = localStorage.getItem("rpsf_login_token");
  if (!token) throw new Error("Admin session required. Please sign in again.");
  const res = await fetch(
    `${API_BASE_URL}/api/admin/users/${userId}/documents/${docId}/file`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Failed to open document");
  }
  return await res.blob();
}

// ===== Result Reports =====
export async function getMeritReport(params = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(
    `${API_BASE_URL}/api/education/result-reports/merit?${qs}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Failed to fetch merit report");
  return data;
}

export async function getSubjectWiseReport(params = {}) {
  const token = localStorage.getItem("rpsf_login_token");
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(
    `${API_BASE_URL}/api/education/result-reports/subject-wise?${qs}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.message || `Failed to fetch subject-wise report (HTTP ${res.status})`,
    );
  }
  return data;
}
