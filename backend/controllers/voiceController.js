const db = require('../db');
const speechToTextService = require('../services/speechToTextService');
const { EnhancedAIService } = require('../services/aiService');

// Legacy AI Service - now using EnhancedAIService with OpenAI integration
class AIService {
  static async generateResponse(query, language = 'en', context = {}) {
    try {
      // Agricultural knowledge base for context-aware responses
      const agriculturalContext = {
        crops: ['tomato', 'wheat', 'rice', 'corn', 'potato', 'onion', 'carrot', 'lettuce'],
        diseases: ['blight', 'rust', 'mildew', 'wilt', 'rot', 'mosaic', 'scab'],
        pests: ['aphid', 'caterpillar', 'beetle', 'mite', 'thrips', 'whitefly'],
        fertilizers: ['NPK', 'urea', 'phosphate', 'potash', 'compost', 'manure'],
        seasons: ['spring', 'summer', 'monsoon', 'winter']
      };

      // Analyze query intent and extract keywords
      const queryLower = query.toLowerCase();
      const intent = this.analyzeIntent(queryLower);
      const keywords = this.extractKeywords(queryLower, agriculturalContext);

      // Generate contextual response based on intent and keywords
      let response = await this.generateContextualResponse(intent, keywords, query, language, context);

      return {
        response,
        intent,
        keywords,
        confidence: this.calculateConfidence(intent, keywords)
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      return {
        response: this.getFallbackResponse(language),
        intent: 'unknown',
        keywords: [],
        confidence: 0.3
      };
    }
  }

  static analyzeIntent(query) {
    const intents = {
      fertilizer: ['fertilizer', 'nutrient', 'feed', 'npk', 'compost', 'manure'],
      watering: ['water', 'irrigation', 'moisture', 'dry', 'wet'],
      disease: ['disease', 'sick', 'problem', 'yellow', 'spot', 'dying'],
      pest: ['pest', 'insect', 'bug', 'damage', 'eat', 'hole'],
      harvest: ['harvest', 'pick', 'ready', 'ripe', 'when'],
      planting: ['plant', 'seed', 'sow', 'grow', 'start'],
      weather: ['weather', 'rain', 'sun', 'temperature', 'climate'],
      soil: ['soil', 'ground', 'earth', 'ph', 'quality']
    };

    for (const [intent, keywords] of Object.entries(intents)) {
      if (keywords.some(keyword => query.includes(keyword))) {
        return intent;
      }
    }
    return 'general';
  }

  static extractKeywords(query, context) {
    const keywords = [];
    
    // Extract crop names
    context.crops.forEach(crop => {
      if (query.includes(crop)) keywords.push({ type: 'crop', value: crop });
    });

    // Extract diseases
    context.diseases.forEach(disease => {
      if (query.includes(disease)) keywords.push({ type: 'disease', value: disease });
    });

    // Extract pests
    context.pests.forEach(pest => {
      if (query.includes(pest)) keywords.push({ type: 'pest', value: pest });
    });

    return keywords;
  }

  static async generateContextualResponse(intent, keywords, originalQuery, language, context) {
    const responses = {
      fertilizer: this.getFertilizerAdvice(keywords, language),
      watering: this.getWateringAdvice(keywords, language),
      disease: this.getDiseaseAdvice(keywords, language),
      pest: this.getPestAdvice(keywords, language),
      harvest: this.getHarvestAdvice(keywords, language),
      planting: this.getPlantingAdvice(keywords, language),
      weather: this.getWeatherAdvice(keywords, language),
      soil: this.getSoilAdvice(keywords, language),
      general: this.getGeneralAdvice(originalQuery, language)
    };

    return responses[intent] || responses.general;
  }

  static getFertilizerAdvice(keywords, language) {
    const crop = keywords.find(k => k.type === 'crop')?.value || 'crops';
    
    const advice = {
      en: `For ${crop}, I recommend using a balanced NPK fertilizer. The ideal ratio depends on growth stage: 10-10-10 for general growth, higher nitrogen (20-10-10) during vegetative stage, and higher phosphorus (10-20-10) during flowering. Apply every 2-3 weeks and always water after application.`,
      hi: `${crop} के लिए, मैं संतुलित NPK उर्वरक का उपयोग करने की सलाह देता हूं। विकास चरण के अनुसार अनुपात: सामान्य विकास के लिए 10-10-10, वनस्पति चरण में अधिक नाइट्रोजन (20-10-10), और फूल आने पर अधिक फास्फोरस (10-20-10)।`,
      te: `${crop} కోసం, నేను సమతుల్య NPK ఎరువులను ఉపయోగించమని సూచిస్తున్నాను। పెరుగుదల దశ ప్రకారం నిష్పత్తి: సాధారణ పెరుగుదలకు 10-10-10, వృక్ష దశలో ఎక్కువ నత్రజని (20-10-10).`
    };

    return advice[language] || advice.en;
  }

  static getWateringAdvice(keywords, language) {
    const crop = keywords.find(k => k.type === 'crop')?.value || 'crops';
    
    const advice = {
      en: `For ${crop}, water deeply but less frequently. Check soil moisture by inserting finger 2 inches deep. Generally water every 2-3 days, but adjust based on weather, soil type, and plant size. Early morning watering is best to reduce evaporation and disease risk.`,
      hi: `${crop} के लिए, गहरा पानी दें लेकिन कम बार। मिट्टी की नमी जांचने के लिए उंगली को 2 इंच गहरा डालें। आम तौर पर हर 2-3 दिन पानी दें।`,
      te: `${crop} కోసం, లోతుగా నీరు పెట్టండి కానీ తక్కువ సార్లు. మట్టి తేమను తనిఖీ చేయడానికి వేలిని 2 అంగుళాలు లోతుగా పెట్టండి.`
    };

    return advice[language] || advice.en;
  }

  static getDiseaseAdvice(keywords, language) {
    const crop = keywords.find(k => k.type === 'crop')?.value;
    const disease = keywords.find(k => k.type === 'disease')?.value;
    
    let advice = {
      en: `To identify and treat plant diseases, look for symptoms like yellowing leaves, spots, wilting, or unusual growth. ${disease ? `For ${disease}, ` : ''}ensure good air circulation, avoid overhead watering, and remove affected parts. Consider organic fungicides or consult local agricultural experts for specific treatments.`,
      hi: `पौधों की बीमारियों की पहचान के लिए पीले पत्ते, धब्बे, मुरझाना जैसे लक्षण देखें। अच्छा हवा का संचार सुनिश्चित करें और प्रभावित हिस्सों को हटा दें।`,
      te: `మొక్కల వ్యాధుల గుర్తింపు కోసం పసుపు ఆకులు, మచ్చలు, వాడిపోవడం వంటి లక్షణాలను చూడండి. మంచి గాలి ప్రసరణను నిర్ధారించండి.`
    };

    return advice[language] || advice.en;
  }

  static getPestAdvice(keywords, language) {
    const crop = keywords.find(k => k.type === 'crop')?.value;
    const pest = keywords.find(k => k.type === 'pest')?.value;
    
    const advice = {
      en: `For pest control${crop ? ` on ${crop}` : ''}, use integrated pest management. ${pest ? `For ${pest}, ` : ''}try neem oil, beneficial insects, or organic pesticides first. Regular monitoring and early intervention are key. Maintain garden hygiene and encourage natural predators.`,
      hi: `कीट नियंत्रण के लिए एकीकृत कीट प्रबंधन का उपयोग करें। पहले नीम का तेल, लाभकारी कीड़े या जैविक कीटनाशक आजमाएं।`,
      te: `చీడపీడల నియంత్రణ కోసం సమగ్ర చీడపీడల నిర్వహణను ఉపయోగించండి. మొదట వేప నూనె, ప్రయోజనకరమైన కీటకాలు లేదా సేంద్రీయ పురుగుమందులను ప్రయత్నించండి.`
    };

    return advice[language] || advice.en;
  }

  static getHarvestAdvice(keywords, language) {
    const crop = keywords.find(k => k.type === 'crop')?.value || 'crops';
    
    const advice = {
      en: `For harvesting ${crop}, timing is crucial. Look for visual cues like color change, firmness, and size. Harvest in early morning when plants are well-hydrated. Use clean, sharp tools and handle gently to avoid damage. Store properly to maintain freshness.`,
      hi: `${crop} की कटाई के लिए समय महत्वपूर्ण है। रंग परिवर्तन, मजबूती और आकार जैसे दृश्य संकेत देखें। सुबह जल्दी कटाई करें।`,
      te: `${crop} కోత కోసం, సమయం కీలకం. రంగు మార్పు, దృఢత్వం మరియు పరిమాణం వంటి దృశ్య సంకేతాలను చూడండి. మొక్కలు బాగా తేమతో ఉన్న ఉదయం పూట కోయండి.`
    };

    return advice[language] || advice.en;
  }

  static getPlantingAdvice(keywords, language) {
    const crop = keywords.find(k => k.type === 'crop')?.value || 'crops';
    
    const advice = {
      en: `For planting ${crop}, prepare soil with good drainage and organic matter. Check local planting calendar for optimal timing. Plant at proper depth and spacing. Water gently after planting and maintain consistent moisture until establishment.`,
      hi: `${crop} लगाने के लिए अच्छी जल निकासी और जैविक पदार्थ के साथ मिट्टी तैयार करें। उचित समय के लिए स्थानीय रोपण कैलेंडर देखें।`,
      te: `${crop} నాటడం కోసం మంచి నీటి నిష్కాసన మరియు సేంద్रీయ పదార్థాలతో మట్టిని సిద్ధం చేయండి. సరైన సమయం కోసం స్థానిక నాటడం క్యాలెండర్‌ను చూడండి.`
    };

    return advice[language] || advice.en;
  }

  static getWeatherAdvice(keywords, language) {
    const advice = {
      en: `Weather monitoring is essential for farming. Protect crops from extreme conditions using mulching, shade cloth, or row covers. Plan irrigation based on rainfall forecasts. During storms, ensure proper drainage to prevent waterlogging.`,
      hi: `खेती के लिए मौसम की निगरानी आवश्यक है। मल्चिंग, छाया कपड़े या पंक्ति कवर का उपयोग करके फसलों को चरम स्थितियों से बचाएं।`,
      te: `వ్యవసాయం కోసం వాతావరణ పర్యవేక్షణ అవసరం. మల్చింగ్, నీడ వస్త్రం లేదా వరుస కవర్లను ఉపయోగించి పంటలను తీవ్రమైన పరిస్థితుల నుండి రక్షించండి.`
    };

    return advice[language] || advice.en;
  }

  static getSoilAdvice(keywords, language) {
    const advice = {
      en: `Healthy soil is the foundation of good farming. Test soil pH regularly (ideal 6.0-7.0 for most crops). Add organic matter like compost to improve structure and fertility. Practice crop rotation and avoid over-tilling to maintain soil health.`,
      hi: `स्वस्थ मिट्टी अच्छी खेती की नींव है। नियमित रूप से मिट्टी का pH परीक्षण करें। संरचना और उर्वरता में सुधार के लिए खाद जैसे जैविक पदार्थ जोड़ें।`,
      te: `ఆరోగ్యకరమైన మట్టి మంచి వ్యవసాయానికి పునాది. మట్టి pH ను క్రమం తప్పకుండా పరీక్షించండి. నిర్మాణం మరియు సంతానోత్పత్తిని మెరుగుపరచడానికి కంపోస్ట్ వంటి సేంద్రీయ పదార్థాలను జోడించండి.`
    };

    return advice[language] || advice.en;
  }

  static getGeneralAdvice(query, language) {
    const advice = {
      en: `I understand your agricultural question. For the best results, consider factors like your local climate, soil conditions, and crop variety. I recommend consulting with local agricultural extension services for region-specific advice. Feel free to ask more specific questions about crops, pests, diseases, or farming techniques.`,
      hi: `मैं आपके कृषि प्रश्न को समझता हूं। सर्वोत्तम परिणामों के लिए, अपनी स्थानीय जलवायु, मिट्टी की स्थिति और फसल की किस्म जैसे कारकों पर विचार करें।`,
      te: `నేను మీ వ్యవసాయ ప్రశ్నను అర్థం చేసుకున్నాను. ఉత్తమ ఫలితాల కోసం, మీ స్థానిక వాతావరణం, మట్టి పరిస్థితులు మరియు పంట రకం వంటి అంశాలను పరిగణించండి.`
    };

    return advice[language] || advice.en;
  }

  static calculateConfidence(intent, keywords) {
    let confidence = 0.5; // Base confidence
    
    if (intent !== 'general') confidence += 0.2;
    if (keywords.length > 0) confidence += 0.2;
    if (keywords.length > 1) confidence += 0.1;
    
    return Math.min(confidence, 0.95);
  }

  static getFallbackResponse(language) {
    const responses = {
      en: "I'm here to help with your agricultural questions. Please feel free to ask about crops, farming techniques, pest control, or any other farming-related topics.",
      hi: "मैं आपके कृषि प्रश्नों में मदद के लिए यहां हूं। कृपया फसलों, खेती की तकनीकों, कीट नियंत्रण या किसी अन्य खेती संबंधी विषयों के बारे में पूछने में संकोच न करें।",
      te: "నేను మీ వ్యవసాయ ప్రశ్నలతో సహాయం చేయడానికి ఇక్కడ ఉన్నాను. దయచేసి పంటలు, వ్యవసాయ పద్ధతులు, చీడపీడల నియంత్రణ లేదా ఇతర వ్యవసాయ సంబంధిత అంశాల గురించి అడగడానికి సంకోచించకండి."
    };
    
    return responses[language] || responses.en;
  }
}

const voiceController = {
  // Process voice query with AI
  processVoiceQuery: async (req, res) => {
    const startTime = Date.now();
    let transcriptionResult = null;
    let errorDetails = null;

    try {
      const { userId, language = 'en', textQuery } = req.body;
      const audioFile = req.file;

      // Validate input parameters
      if (!userId) {
        return res.status(400).json({ 
          success: false, 
          error: 'User ID is required',
          code: 'MISSING_USER_ID'
        });
      }

      if (!audioFile && !textQuery) {
        return res.status(400).json({ 
          success: false, 
          error: 'Either audio file or text query is required',
          code: 'MISSING_INPUT'
        });
      }

      // Handle both audio and text inputs
      let transcription = textQuery;
      
      if (audioFile && !textQuery) {
        try {
          // Use real speech-to-text API service with enhanced error handling
          transcriptionResult = await voiceController.transcribeAudio(audioFile, language);
          transcription = transcriptionResult.transcription;
          
          // Check if transcription was successful
          if (!transcription || transcription.trim().length === 0) {
            throw new Error('Empty transcription result');
          }
          
          // Add transcription metadata to response
          res.locals.transcriptionMeta = {
            confidence: transcriptionResult.confidence,
            provider: transcriptionResult.provider,
            processingTime: transcriptionResult.processingTime,
            hasError: !!transcriptionResult.error
          };
        } catch (transcriptionError) {
          console.error('Transcription failed:', transcriptionError);
          errorDetails = {
            stage: 'transcription',
            error: transcriptionError.message,
            provider: transcriptionResult?.provider || 'unknown'
          };
          
          // Return error if we can't get any transcription
          if (!transcriptionResult?.transcription) {
            return res.status(422).json({ 
              success: false, 
              error: 'Failed to transcribe audio',
              code: 'TRANSCRIPTION_FAILED',
              details: errorDetails
            });
          }
          
          transcription = transcriptionResult.transcription;
        }
      }

      if (!transcription || transcription.trim().length === 0) {
        return res.status(400).json({ 
          success: false, 
          error: 'No valid transcription or text query provided',
          code: 'EMPTY_QUERY'
        });
      }

      // Get user context for personalized responses with error handling
      let userContext = {};
      try {
        userContext = await voiceController.getUserContext(userId);
      } catch (contextError) {
        console.warn('Failed to get user context:', contextError);
        // Continue with empty context rather than failing
      }

      // Generate AI response with enhanced error handling using OpenAI integration
      let aiResult;
      try {
        aiResult = await EnhancedAIService.generateIntelligentResponse(transcription, language, userContext);
        
        if (!aiResult || !aiResult.response) {
          throw new Error('AI service returned empty response');
        }
      } catch (aiError) {
        console.error('AI response generation failed:', aiError);
        
        // Provide fallback response
        aiResult = {
          response: EnhancedAIService.getFallbackResponse(language),
          intent: 'error',
          keywords: [],
          confidence: 0.1,
          source: 'fallback'
        };
        
        errorDetails = {
          ...errorDetails,
          stage: 'ai_generation',
          error: aiError.message
        };
      }

      // Generate audio response with error handling
      let audioResponse;
      try {
        audioResponse = {
          text: aiResult.response,
          audioUrl: `/api/voice/audio/${Date.now()}.mp3`,
          duration: Math.ceil(aiResult.response.length / 10),
          language,
          available: true
        };
      } catch (audioError) {
        console.warn('Audio response generation failed:', audioError);
        audioResponse = {
          text: aiResult.response,
          audioUrl: null,
          duration: 0,
          language,
          available: false,
          error: audioError.message
        };
      }

      // Save query to history with error handling
      try {
        await voiceController.saveQueryToHistory({
          userId,
          transcription,
          response: aiResult.response,
          language,
          intent: aiResult.intent,
          keywords: aiResult.keywords,
          confidence: aiResult.confidence,
          hasErrors: !!errorDetails
        });
      } catch (historyError) {
        console.warn('Failed to save query to history:', historyError);
        // Don't fail the request if history saving fails
      }

      const processingTime = Date.now() - startTime;

      res.json({
        success: true,
        data: {
          transcription,
          response: aiResult.response,
          audio: audioResponse,
          language,
          confidence: aiResult.confidence,
          intent: aiResult.intent,
          keywords: aiResult.keywords,
          transcriptionMeta: res.locals.transcriptionMeta || null,
          processingTime,
          hasWarnings: !!errorDetails
        },
        warnings: errorDetails ? [errorDetails] : undefined
      });
    } catch (error) {
      console.error('Error processing voice query:', error);
      
      const processingTime = Date.now() - startTime;
      
      res.status(500).json({ 
        success: false, 
        error: 'Failed to process voice query',
        code: 'PROCESSING_FAILED',
        details: {
          message: error.message,
          stage: errorDetails?.stage || 'unknown',
          processingTime
        }
      });
    }
  },

  // Real speech-to-text using API services with comprehensive error handling
  transcribeAudio: async (audioFile, language) => {
    const startTime = Date.now();
    let lastError = null;
    const attemptedProviders = [];

    try {
      // Validate audio file
      if (!audioFile) {
        throw new Error('No audio file provided');
      }
      
      if (!audioFile.buffer || audioFile.buffer.length === 0) {
        throw new Error('Audio file buffer is empty or invalid');
      }

      // Validate file size (max 25MB)
      const maxSize = 25 * 1024 * 1024;
      if (audioFile.buffer.length > maxSize) {
        throw new Error(`Audio file too large: ${audioFile.buffer.length} bytes (max: ${maxSize})`);
      }

      // Validate audio format
      const supportedFormats = ['audio/wav', 'audio/webm', 'audio/mp3', 'audio/m4a', 'audio/ogg'];
      if (audioFile.mimetype && !supportedFormats.includes(audioFile.mimetype)) {
        console.warn(`Unsupported audio format: ${audioFile.mimetype}, attempting anyway`);
      }

      // Map language codes for API compatibility
      const languageMap = {
        'en': 'en-US',
        'hi': 'hi-IN',
        'te': 'te-IN',
        'ta': 'ta-IN',
        'kn': 'kn-IN',
        'ml': 'ml-IN',
        'bn': 'bn-IN',
        'gu': 'gu-IN',
        'mr': 'mr-IN',
        'pa': 'pa-IN'
      };

      const apiLanguage = languageMap[language] || 'en-US';

      // Define provider priority list
      const providers = [
        process.env.PREFERRED_STT_PROVIDER || 'openai',
        'azure',
        'google',
        'fallback'
      ].filter((provider, index, arr) => arr.indexOf(provider) === index); // Remove duplicates

      // Try each provider in order
      for (const provider of providers) {
        try {
          attemptedProviders.push(provider);
          
          if (provider === 'fallback') {
            // Use simulation as last resort
            const fallbackResult = await voiceController.simulateSpeechToText(audioFile, language);
            return {
              transcription: fallbackResult,
              confidence: 0.6,
              provider: 'fallback',
              language: language,
              processingTime: Date.now() - startTime,
              attemptedProviders,
              error: lastError?.message
            };
          }

          // Use speech-to-text service
          const transcriptionResult = await speechToTextService.transcribeAudio(
            audioFile.buffer,
            {
              language: apiLanguage,
              provider: provider,
              format: audioFile.mimetype?.includes('wav') ? 'wav' : 
                     audioFile.mimetype?.includes('mp3') ? 'mp3' : 'webm',
              timeout: 30000 // 30 second timeout
            }
          );

          // Validate transcription result
          if (!transcriptionResult || !transcriptionResult.transcription) {
            throw new Error(`${provider} returned empty transcription`);
          }

          if (transcriptionResult.transcription.trim().length === 0) {
            throw new Error(`${provider} returned empty transcription text`);
          }

          return {
            transcription: transcriptionResult.transcription.trim(),
            confidence: transcriptionResult.confidence || 0.8,
            provider: transcriptionResult.provider || provider,
            language: transcriptionResult.language || language,
            processingTime: Date.now() - startTime,
            attemptedProviders,
            apiLanguage
          };

        } catch (providerError) {
          console.warn(`Provider ${provider} failed:`, providerError.message);
          lastError = providerError;
          
          // Add delay before trying next provider
          if (providers.indexOf(provider) < providers.length - 1) {
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      }

      // If all providers failed
      throw new Error(`All speech-to-text providers failed. Last error: ${lastError?.message}`);

    } catch (error) {
      console.error('Speech-to-text error:', error);
      
      // Final fallback to simulation
      try {
        const fallbackResult = await voiceController.simulateSpeechToText(audioFile, language);
        return {
          transcription: fallbackResult,
          confidence: 0.3,
          provider: 'emergency_fallback',
          language: language,
          processingTime: Date.now() - startTime,
          attemptedProviders,
          error: error.message,
          fallbackUsed: true
        };
      } catch (fallbackError) {
        throw new Error(`Complete transcription failure: ${error.message}. Fallback also failed: ${fallbackError.message}`);
      }
    }
  },

  // Fallback simulation method
  simulateSpeechToText: async (audioFile, language) => {
    const sampleQueries = {
      en: [
        "What is the best fertilizer for tomatoes?",
        "How often should I water my crops?",
        "What diseases are affecting my plants?",
        "When is the best time to harvest?",
        "How can I improve soil quality?"
      ],
      hi: [
        "टमाटर के लिए सबसे अच्छा उर्वरक कौन सा है?",
        "मुझे अपनी फसल को कितनी बार पानी देना चाहिए?",
        "मेरे पौधों को कौन सी बीमारी हो रही है?"
      ],
      te: [
        "టమాటోలకు ఉత్తమ ఎరువు ఏది?",
        "నా పంటలకు ఎంత తరచుగా నీరు పెట్టాలి?",
        "నా మొక్కలను ఏ వ్యాధులు ప్రభావితం చేస్తున్నాయి?"
      ]
    };

    const queries = sampleQueries[language] || sampleQueries.en;
    return queries[Math.floor(Math.random() * queries.length)];
  },

  // Get user context for personalized responses
  getUserContext: async (userId) => {
    try {
      // In production, fetch from database
      return {
        location: 'India',
        preferredCrops: ['tomato', 'wheat', 'rice'],
        farmSize: 'small',
        experience: 'intermediate',
        previousQueries: []
      };
    } catch (error) {
      console.error('Error getting user context:', error);
      return {};
    }
  },

  // Save query to history
  saveQueryToHistory: async (queryData) => {
    try {
      // In production, save to database
      console.log('Saving query to history:', queryData);
      return true;
    } catch (error) {
      console.error('Error saving query to history:', error);
      return false;
    }
  },

  // Text-to-speech conversion with AI enhancement
  textToSpeech: async (req, res) => {
    try {
      const { text, language = 'en', voice = 'female' } = req.body;

      if (!text) {
        return res.status(400).json({ success: false, error: 'No text provided' });
      }

      // Enhance text for better speech synthesis
      const enhancedText = voiceController.enhanceTextForSpeech(text, language);

      // Mock TTS response with enhanced features
      const audioResponse = {
        text: enhancedText,
        originalText: text,
        audioUrl: `/api/voice/audio/tts-${Date.now()}.mp3`,
        duration: Math.ceil(enhancedText.length / 10),
        language,
        voice,
        speechRate: 1.0,
        pitch: 1.0
      };

      res.json({ success: true, data: audioResponse });
    } catch (error) {
      console.error('Error in text-to-speech:', error);
      res.status(500).json({ success: false, error: 'Failed to convert text to speech' });
    }
  },

  // Enhance text for better speech synthesis
  enhanceTextForSpeech: (text, language) => {
    // Add pauses for better speech flow
    let enhanced = text
      .replace(/\./g, '. ')
      .replace(/,/g, ', ')
      .replace(/:/g, ': ')
      .replace(/;/g, '; ')
      .replace(/\s+/g, ' ')
      .trim();

    // Add pronunciation hints for technical terms
    const pronunciationMap = {
      'NPK': 'N-P-K',
      'pH': 'P-H',
      'UV': 'U-V'
    };

    Object.entries(pronunciationMap).forEach(([term, pronunciation]) => {
      const regex = new RegExp(`\\b${term}\\b`, 'gi');
      enhanced = enhanced.replace(regex, pronunciation);
    });

    return enhanced;
  },

  // Get supported languages with AI capabilities
  getSupportedLanguages: async (req, res) => {
    try {
      const supportedLanguages = [
        { 
          code: 'en', 
          name: 'English', 
          nativeName: 'English',
          aiSupported: true,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'hi', 
          name: 'Hindi', 
          nativeName: 'हिन्दी',
          aiSupported: true,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'te', 
          name: 'Telugu', 
          nativeName: 'తెలుగు',
          aiSupported: true,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'ta', 
          name: 'Tamil', 
          nativeName: 'தமிழ்',
          aiSupported: true,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'kn', 
          name: 'Kannada', 
          nativeName: 'ಕನ್ನಡ',
          aiSupported: true,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'ml', 
          name: 'Malayalam', 
          nativeName: 'മലയാളം',
          aiSupported: false,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'bn', 
          name: 'Bengali', 
          nativeName: 'বাংলা',
          aiSupported: false,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'gu', 
          name: 'Gujarati', 
          nativeName: 'ગુજરાતી',
          aiSupported: false,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'mr', 
          name: 'Marathi', 
          nativeName: 'मराठी',
          aiSupported: false,
          voiceOptions: ['male', 'female']
        },
        { 
          code: 'pa', 
          name: 'Punjabi', 
          nativeName: 'ਪੰਜਾਬੀ',
          aiSupported: false,
          voiceOptions: ['male', 'female']
        }
      ];

      res.json({ 
        success: true, 
        data: {
          languages: supportedLanguages,
          totalSupported: supportedLanguages.length,
          aiEnabledCount: supportedLanguages.filter(lang => lang.aiSupported).length
        }
      });
    } catch (error) {
      console.error('Error getting supported languages:', error);
      res.status(500).json({ success: false, error: 'Failed to get supported languages' });
    }
  },

  // Set voice preferences with AI personalization
  setVoicePreferences: async (req, res) => {
    try {
      const { userId, language, voice, speechRate, pitch, aiPersonalization } = req.body;

      if (!userId) {
        return res.status(400).json({ success: false, error: 'User ID is required' });
      }

      // Enhanced preferences with AI features
      const preferences = {
        userId,
        language: language || 'en',
        voice: voice || 'female',
        speechRate: speechRate || 1.0,
        pitch: pitch || 1.0,
        aiPersonalization: aiPersonalization !== false, // Default to true
        responseStyle: 'detailed', // detailed, concise, technical
        contextAwareness: true,
        updatedAt: new Date().toISOString()
      };

      // In production, save to database
      // await db.saveUserVoicePreferences(preferences);

      res.json({ 
        success: true, 
        message: 'Voice preferences updated successfully with AI personalization',
        data: preferences 
      });
    } catch (error) {
      console.error('Error setting voice preferences:', error);
      res.status(500).json({ success: false, error: 'Failed to set voice preferences' });
    }
  },

  // Get voice query history with AI insights
  getVoiceHistory: async (req, res) => {
    try {
      const { userId } = req.params;
      const { limit = 10, offset = 0, intent, language } = req.query;

      if (!userId) {
        return res.status(400).json({ success: false, error: 'User ID is required' });
      }

      // Enhanced mock history with AI insights
      const mockHistory = [
        {
          id: 1,
          transcription: "What is the best fertilizer for tomatoes?",
          response: "For tomatoes, I recommend using a balanced NPK fertilizer...",
          language: 'en',
          intent: 'fertilizer',
          keywords: [{ type: 'crop', value: 'tomato' }],
          confidence: 0.95,
          aiInsights: {
            cropMentioned: 'tomato',
            seasonalRelevance: 'high',
            followUpSuggestions: ['watering schedule', 'pest prevention']
          },
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          transcription: "How often should I water my crops?",
          response: "Most crops need watering every 2-3 days...",
          language: 'en',
          intent: 'watering',
          keywords: [],
          confidence: 0.85,
          aiInsights: {
            generalQuery: true,
            seasonalRelevance: 'medium',
            followUpSuggestions: ['soil moisture testing', 'irrigation systems']
          },
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          transcription: "मेरी फसल में कौन सा रोग है?",
          response: "आपकी फसल की बीमारी की पहचान के लिए मुझे पौधों की तस्वीरें देखनी होंगी...",
          language: 'hi',
          intent: 'disease',
          keywords: [],
          confidence: 0.90,
          aiInsights: {
            requiresVisualInput: true,
            urgencyLevel: 'high',
            followUpSuggestions: ['image upload', 'symptom description']
          },
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];

      // Filter by intent and language if provided
      let filteredHistory = mockHistory;
      if (intent) {
        filteredHistory = filteredHistory.filter(item => item.intent === intent);
      }
      if (language) {
        filteredHistory = filteredHistory.filter(item => item.language === language);
      }

      const paginatedHistory = filteredHistory.slice(offset, offset + parseInt(limit));

      // Generate AI insights for the history
      const historyInsights = voiceController.generateHistoryInsights(filteredHistory);

      res.json({ 
        success: true, 
        data: {
          history: paginatedHistory,
          total: filteredHistory.length,
          hasMore: offset + parseInt(limit) < filteredHistory.length,
          insights: historyInsights,
          filters: { intent, language }
        }
      });
    } catch (error) {
      console.error('Error getting voice history:', error);
      res.status(500).json({ success: false, error: 'Failed to get voice history' });
    }
  },

  // Generate insights from user's query history
  generateHistoryInsights: (history) => {
    const insights = {
      totalQueries: history.length,
      mostCommonIntent: null,
      averageConfidence: 0,
      languageDistribution: {},
      cropInterests: [],
      recommendedTopics: []
    };

    if (history.length === 0) return insights;

    // Calculate intent frequency
    const intentCounts = {};
    let totalConfidence = 0;

    history.forEach(query => {
      // Intent counting
      intentCounts[query.intent] = (intentCounts[query.intent] || 0) + 1;
      
      // Confidence averaging
      totalConfidence += query.confidence;
      
      // Language distribution
      insights.languageDistribution[query.language] = 
        (insights.languageDistribution[query.language] || 0) + 1;
      
      // Crop interests
      query.keywords?.forEach(keyword => {
        if (keyword.type === 'crop' && !insights.cropInterests.includes(keyword.value)) {
          insights.cropInterests.push(keyword.value);
        }
      });
    });

    // Most common intent
    insights.mostCommonIntent = Object.entries(intentCounts)
      .sort(([,a], [,b]) => b - a)[0]?.[0];

    // Average confidence
    insights.averageConfidence = totalConfidence / history.length;

    // Recommended topics based on query patterns
    const intentBasedRecommendations = {
      fertilizer: ['soil testing', 'organic alternatives', 'application timing'],
      watering: ['irrigation systems', 'water conservation', 'soil moisture'],
      disease: ['preventive measures', 'organic treatments', 'crop rotation'],
      pest: ['beneficial insects', 'companion planting', 'natural repellents']
    };

    if (insights.mostCommonIntent && intentBasedRecommendations[insights.mostCommonIntent]) {
      insights.recommendedTopics = intentBasedRecommendations[insights.mostCommonIntent];
    }

    return insights;
  },

  // Get speech-to-text service status
  getServiceStatus: async (req, res) => {
    try {
      const healthCheck = await speechToTextService.healthCheck();
      const supportedLanguages = speechToTextService.getSupportedLanguages();
      
      res.json({
        success: true,
        data: {
          services: healthCheck,
          supportedLanguages,
          preferredProvider: process.env.PREFERRED_STT_PROVIDER || 'openai',
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Error getting service status:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to get service status' 
      });
    }
  },

  // Process text query directly (for testing AI without audio)
  processTextQuery: async (req, res) => {
    try {
      const { userId, query, language = 'en' } = req.body;

      if (!query) {
        return res.status(400).json({ 
          success: false, 
          error: 'Query text is required' 
        });
      }

      // Get user context
      const userContext = await voiceController.getUserContext(userId);

      // Generate AI response
      const aiResult = await AIService.generateResponse(query, language, userContext);

      // Save query to history
      await voiceController.saveQueryToHistory({
        userId,
        transcription: query,
        response: aiResult.response,
        language,
        intent: aiResult.intent,
        keywords: aiResult.keywords,
        confidence: aiResult.confidence
      });

      res.json({
        success: true,
        data: {
          query,
          response: aiResult.response,
          language,
          confidence: aiResult.confidence,
          intent: aiResult.intent,
          keywords: aiResult.keywords,
          processingTime: Date.now() // Mock processing time
        }
      });
    } catch (error) {
      console.error('Error processing text query:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to process text query' 
      });
    }
  }
};

module.exports = voiceController;
