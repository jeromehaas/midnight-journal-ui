// GET ENV VARIABLES
const { VITE_API_BASE_URL } = import.meta.env

// FUNCTION: GET DIARY ENTRIES
const getAuthToken = async ({ secretKey }) => {

  // SEND REQUEST
  const res = await fetch(`${ VITE_API_BASE_URL }/authorizer`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${ secretKey }`
    }
  })

  // CHECK RESPONSE
  if (!res.ok) {
    throw new Error('Failed to get auth token');
  }

  // RETURN
  return await res.json()
}

// EXPORTS
export default {
  getAuthToken,
};
