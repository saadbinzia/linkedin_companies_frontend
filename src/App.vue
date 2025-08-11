<script setup>
import { ref, onMounted } from 'vue'
import { apiService } from '@/services/api'

const helloMessage = ref('')
const healthStatus = ref(null)
const loading = ref(false)
const error = ref('')
const appTitle = import.meta.env.VITE_APP_TITLE || 'Location Scraping App'

// Search form data
const companyName = ref('')
const location = ref('')
const searchLoading = ref(false)
const searchResults = ref([])
const searchError = ref('')
const showSuggestions = ref(false)
const suggestions = ref([])
const suggestionsLoading = ref(false)
// Removed: const searchType = ref('google')

const fetchData = async () => {
  loading.value = true
  error.value = ''
  
  try {
    // Fetch hello message
    helloMessage.value = await apiService.getHello()
    
    // Fetch health status
    healthStatus.value = await apiService.getHealth()
  } catch (err) {
    error.value = `Error connecting to backend: ${err.message}`
    console.error('API Error:', err)
  } finally {
    loading.value = false
  }
}

const handleLocationInput = async () => {
  if (location.value.trim().length > 2) {
    suggestionsLoading.value = true
    try {
      const results = await apiService.getSuggestions(location.value)
      suggestions.value = results
      showSuggestions.value = results.length > 0
    } catch (err) {
      console.error('Error getting suggestions:', err)
      suggestions.value = []
      showSuggestions.value = false
    } finally {
      suggestionsLoading.value = false
    }
  } else {
    showSuggestions.value = false
    suggestions.value = []
  }
}

const selectSuggestion = (suggestion) => {
  location.value = suggestion
  showSuggestions.value = false
  suggestions.value = []
}

const handleSearch = async () => {
  if (!companyName.value.trim() || !location.value.trim()) {
    alert('Please fill in both company name and location')
    return
  }
  
  searchLoading.value = true
  searchError.value = ''
  searchResults.value = []
  
  try {
    // Always use Google Search
    const results = await apiService.searchCompanies(companyName.value, location.value)
    searchResults.value = results
    console.log('Search results:', results)
  } catch (err) {
    console.error('Search error:', err)
    searchError.value = `Search failed: ${err.message}`
  } finally {
    searchLoading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <!-- Animated Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div class="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
    </div>

    <div class="relative z-10 min-h-screen py-8">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <header class="text-center mb-12">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6 shadow-lg">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </div>
          <h1 class="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-4">
            {{ appTitle }}
          </h1>
          <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
        </header>

        <!-- Main Content -->
        <main>
          <div class="flex justify-center">
            <!-- Search Card -->
            <div class="w-full max-w-2xl bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
              <div class="flex items-center mb-6">
                <h2 class="text-2xl font-bold text-gray-900">Search Companies</h2>
              </div>
              
              <form @submit.prevent="handleSearch" class="space-y-6">
                <!-- Removed: Search Type Selector -->
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Company Name Input -->
                  <div>
                    <label for="companyName" class="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <div class="relative">
                      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                        </svg>
                      </div>
                      <input
                        id="companyName"
                        v-model="companyName"
                        type="text"
                        placeholder="Enter company name..."
                        class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                        required
                      />
                    </div>
                  </div>
                  
                  <!-- Location Input -->
                  <div>
                    <label for="location" class="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <div class="relative">
                      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                      </div>
                      <input
                        id="location"
                        v-model="location"
                        type="text"
                        placeholder="Enter location (country, city, etc.)..."
                        @input="handleLocationInput"
                        @focus="handleLocationInput"
                        class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                        required
                      />
                      
                      <!-- Loading indicator -->
                      <div v-if="suggestionsLoading" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <svg class="animate-spin h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      </div>
                      
                      <!-- Google Suggestions Dropdown -->
                      <div v-if="showSuggestions && suggestions.length > 0" class="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        <div
                          v-for="suggestion in suggestions"
                          :key="suggestion"
                          @click="selectSuggestion(suggestion)"
                          class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm text-gray-700 border-b border-gray-100 last:border-b-0 flex items-center"
                        >
                          <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                          </svg>
                          {{ suggestion }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Search Button -->
                <button 
                  type="submit"
                  :disabled="searchLoading"
                  class="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <svg v-if="searchLoading" class="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                  {{ searchLoading ? 'Searching...' : 'Search' }}
                </button>
              </form>
              
              <!-- Error Display -->
              <div v-if="searchError" class="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-red-800">{{ searchError }}</span>
                </div>
              </div>
              
              <!-- Results Display -->
              <div v-if="searchResults.length > 0" class="mt-8">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">
                  LinkedIn Company Details ({{ searchResults.length }} found)
                </h3>
                <div class="space-y-6">
                  <div 
                    v-for="(result, index) in searchResults" 
                    :key="index"
                    class="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
                  >
                    <!-- Company Header -->
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex-1">
                        <h4 class="text-xl font-bold text-gray-900 mb-2">
                          <a 
                            :href="result.link" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            class="text-blue-600 hover:text-blue-800 transition-colors duration-200"
                          >
                            {{ result.title }}
                          </a>
                        </h4>
                        <p class="text-gray-600 text-sm mb-3">{{ result.snippet }}</p>
                      </div>
                      
                      <div class="ml-4">
                        <a 
                          :href="result.link" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          class="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                          </svg>
                          Visit LinkedIn
                        </a>
                      </div>
                    </div>

                    <!-- LinkedIn Data Section (Always shown since we only return LinkedIn results) -->
                    <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-5">
                      <div class="flex items-center mb-4">
                        <svg class="w-6 h-6 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        <h5 class="text-lg font-semibold text-gray-800">LinkedIn Company Details</h5>
                      </div>
                      
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Description -->
                        <div v-if="result.linkedinData.description" class="md:col-span-2">
                          <div class="bg-white/70 rounded-lg p-4">
                            <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                              <svg class="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                              </svg>
                              About Company
                            </h6>
                            <p class="text-gray-600 text-sm leading-relaxed">{{ result.linkedinData.description }}</p>
                          </div>
                        </div>

                        <!-- Industry -->
                        <div v-if="result.linkedinData.industry" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                            </svg>
                            Industry
                          </h6>
                          <p class="text-gray-600 text-sm">{{ result.linkedinData.industry }}</p>
                        </div>

                        <!-- Company Size -->
                        <div v-if="result.linkedinData.companySize" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                            Company Size
                          </h6>
                          <p class="text-gray-600 text-sm">{{ result.linkedinData.companySize }}</p>
                        </div>

                        <!-- Location -->
                        <div v-if="result.linkedinData.location" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            Headquarters
                          </h6>
                          <p class="text-gray-600 text-sm">{{ result.linkedinData.location }}</p>
                        </div>

                        <!-- Website -->
                        <div v-if="result.linkedinData.website" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
                            </svg>
                            Website
                          </h6>
                          <a 
                            :href="result.linkedinData.website.startsWith('http') ? result.linkedinData.website : 'https://' + result.linkedinData.website" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            class="text-blue-600 hover:text-blue-800 text-sm transition-colors duration-200"
                          >
                            {{ result.linkedinData.website }}
                          </a>
                        </div>

                        <!-- Organization Type -->
                        <div v-if="result.linkedinData.organizationType" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                            </svg>
                            Organization Type
                          </h6>
                          <p class="text-gray-600 text-sm">{{ result.linkedinData.organizationType }}</p>
                        </div>

                        <!-- Founded -->
                        <div v-if="result.linkedinData.founded" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                            Founded
                          </h6>
                          <p class="text-gray-600 text-sm">{{ result.linkedinData.founded }}</p>
                        </div>

                        <!-- Specialties -->
                        <div v-if="result.linkedinData.specialties" class="md:col-span-2">
                          <div class="bg-white/70 rounded-lg p-4">
                            <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                              <svg class="w-4 h-4 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                              </svg>
                              Specialties
                            </h6>
                            <p class="text-gray-600 text-sm">{{ result.linkedinData.specialties }}</p>
                          </div>
                        </div>

                        <!-- Followers -->
                        <div v-if="result.linkedinData.followers" class="bg-white/70 rounded-lg p-4">
                          <h6 class="font-semibold text-gray-700 mb-2 flex items-center">
                            <svg class="w-4 h-4 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                            Followers
                          </h6>
                          <p class="text-gray-600 text-sm">{{ result.linkedinData.followers }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- No LinkedIn Results Found -->
              <div v-else-if="searchResults.length === 0 && !searchLoading && !searchError && (companyName || location)" class="mt-8">
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                  <svg class="w-12 h-12 text-yellow-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">No LinkedIn Company Pages Found</h3>
                  <p class="text-gray-600">
                    We couldn't find any LinkedIn company pages for "{{ companyName }}" in "{{ location }}". 
                    Try searching with different keywords or check if the company has a LinkedIn presence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>


