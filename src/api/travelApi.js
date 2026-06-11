const BASE_URL = 'http://localhost:8081/api/travel-items'

export const getAllTravelItems = async () => {
  const response = await fetch(BASE_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch travel items')
  }

  return response.json()
}

const getAuthHeaders = () => {
    const token = localStorage.getItem('token')
  
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }
  }

export const getTravelItemsByCountry = async (country) => {
  const response = await fetch(`${BASE_URL}/country/${country}`)

  if (!response.ok) {
    throw new Error('Failed to fetch country items')
  }

  return response.json()
}

export const getTravelItemById = async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`)
  
    if (!response.ok) {
      throw new Error('Failed to fetch travel item')
    }
  
    return response.json()
  }

  export const generateAiPlan = async (requestBody) => {
    const response = await fetch(
      'http://localhost:8081/api/ai/plan-trip',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to generate AI travel plan')
    }
  
    return response.json()
  }

  export const saveAiPlan = async (planData) => {
    const response = await fetch('http://localhost:8081/api/ai-plans', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(planData),
    })
  
    if (!response.ok) {
      throw new Error('Failed to save AI plan')
    }
  
    return response.json()
  }

  export const getSavedAiPlans = async () => {
    const response = await fetch(
      'http://localhost:8081/api/ai-plans',
      {
        headers: getAuthHeaders(),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to fetch saved AI plans')
    }
  
    return response.json()
  }

  export const deleteSavedAiPlan = async (id) => {
    const response = await fetch(
      `http://localhost:8081/api/ai-plans/${id}`,
      {
        method: 'DELETE',
        headers: getAuthHeaders(),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to delete saved AI plan')
    }
  }

  export const getSavedAiPlanById = async (id) => {
    const response = await fetch(`http://localhost:8081/api/ai-plans/${id}`)
  
    if (!response.ok) {
      throw new Error('Failed to fetch saved AI plan')
    }
  
    return response.json()
  }

  export const saveDiaryMemory = async (memoryData) => {
    const response = await fetch(
      'http://localhost:8081/api/diary-memories',
      {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(memoryData),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to save diary memory')
    }
  
    return response.json()
  }
  
  export const getDiaryMemories = async () => {
    const response = await fetch(
      'http://localhost:8081/api/diary-memories',
      {
        headers: getAuthHeaders(),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to fetch diary memories')
    }
  
    return response.json()
  }
  
  export const deleteDiaryMemory = async (id) => {
    const response = await fetch(
      `http://localhost:8081/api/diary-memories/${id}`,
      {
        method: 'DELETE',
        headers: getAuthHeaders(),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to delete diary memory')
    }
  }

  export const getDiaryMemoryById = async (id) => {

    const response = await fetch(
      `http://localhost:8081/api/diary-memories/${id}`,
      {
        headers: getAuthHeaders(),
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to fetch diary memory')
    }
  
    return response.json()
}

  export const getAllCountries = async () => {
    const response = await fetch('http://localhost:8081/api/countries')
  
    if (!response.ok) {
      throw new Error('Failed to fetch countries')
    }
  
    return response.json()
  }
  
  export const getPopularCountries = async () => {
    const response = await fetch('http://localhost:8081/api/countries/popular')
  
    if (!response.ok) {
      throw new Error('Failed to fetch popular countries')
    }
  
    return response.json()
  }

  export const generateItemInsights = async (itemData) => {
    const response = await fetch('http://localhost:8081/api/ai/item-insights', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(itemData),
    })
  
    if (!response.ok) {
      throw new Error('Failed to generate item insights')
    }
  
    return response.json()
  }

  export const signupUser = async (userData) => {
    const response = await fetch(
      'http://localhost:8081/api/auth/signup',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      }
    )
  
    if (!response.ok) {
      throw new Error('Signup failed')
    }
  
    return response.json()
  }
  
  export const loginUser = async (userData) => {
    const response = await fetch(
      'http://localhost:8081/api/auth/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      }
    )
  
    if (!response.ok) {
      throw new Error('Login failed')
    }
  
    return response.json()
  }

  export const uploadMemoryImage = async (file) => {

    const formData = new FormData()
  
    formData.append('file', file)
  
    const response = await fetch(
      'http://localhost:8081/api/upload',
      {
        method: 'POST',
        body: formData,
      }
    )
  
    if (!response.ok) {
      throw new Error('Failed to upload image')
    }
  
    return response.json()
  }

  export const askTravelPlanner = async (question) => {
    const response = await fetch(
      `http://localhost:8081/api/rag/ask?question=${encodeURIComponent(question)}`
    )
  
    if (!response.ok) {
      throw new Error('Failed to ask Travel Planner')
    }
  
    return response.json()
  }