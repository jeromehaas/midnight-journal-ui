// GET ENV VARIABLES
const { VITE_API_BASE_URL } = import.meta.env

// FUNCTION: GET DIARY ENTRIES
const getDiaryEntries = async ({ masterSecretKey }) => {

  // SEND REQUEST
  const res = await fetch(`${ VITE_API_BASE_URL }/diary-entries`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${ masterSecretKey }`
    }
  })

  // CHECK RESPONSE
  if (!res.ok) {
    throw new Error('Failed to fetch diary entries')
  }

  // RETURN
  return await res.json()

}

// FUNCTION: GET DIARY ENTRY
const getDiaryEntry = async ({ masterSecretKey, data }) => {

  // SEND REQUEST
  const res = await fetch(`${ VITE_API_BASE_URL }/diary-entries/${ data.id }`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ masterSecretKey }`
    }
  })

  // CHECK RESPONSE
  if (!res.ok) {
    throw new Error('Failed to fetch diary entry')
  }

  // RETURN
  return await res.json()

}

// FUNCTION: CREATE DIARY ENTRY
const createDiaryEntry = async ({ masterSecretKey }) => {

  // SEND REQUEST
  const res = await fetch(`${ VITE_API_BASE_URL }/diary-entries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ masterSecretKey }`
    },
    body: JSON.stringify({
      title: 'New Entry',
      text: ''
    })
  })

  // CHECK RESPONSE
  if (!res.ok) {
    throw new Error('Failed to create diary entry')
  }

  // RETURN
  return await res.json()

}

// FUNCTION: UPDATE DIARY ENTRY
const updateDiaryEntry = async ({ data, masterSecretKey }) => {

  // SEND REQUEST
  const res = await fetch(`${ VITE_API_BASE_URL }/diary-entries/${ data.id }`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ masterSecretKey }`
    },
    body: JSON.stringify({
      title: data.title,
      text: data.text
    })
  })

  // CHECK RESPONSE
  if (!res.ok) {
    throw new Error('Failed to update diary entry')
  }

  // RETURN
  return await res.json()

}

// FUNCTION: DELETE DIARY ENTRY
const deleteDiaryEntry = async ({ data, masterSecretKey }) => {

  // SEND REQUEST
  const res = await fetch(`${ VITE_API_BASE_URL }/diary-entries/${ data.id }`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ masterSecretKey }`
    }
  })

  // CHECK RESPONSE
  if (!res.ok) {
    throw new Error('Failed to delete diary entry')
  }

  // RETURN
  return await res.json()

}

// EXPORTS
export default {
  getDiaryEntry,
  getDiaryEntries,
  createDiaryEntry,
  updateDiaryEntry,
  deleteDiaryEntry
}
