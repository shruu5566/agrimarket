// backend/routes/mandi.js
const express = require('express');
const axios = require('axios'); // We use axios if we are calling external APIs like data.gov.in
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        // Get the list of crops the frontend is asking for
        const requestedCrops = req.query.crops ? req.query.crops.split(',') : [];

        /* 
          ========================================================================
          NOTE: To use the REAL Government API, you would uncomment the following:
          ========================================================================
          const GOVT_API_KEY = "your_secret_api_key_from_data.gov.in";
          const apiResponse = await axios.get(`https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${GOVT_API_KEY}&format=json&limit=100`);
          // Then you would map through apiResponse.data.records and return it.
        */

        // --- REAL-TIME SIMULATOR FOR APPS/PORTFOLIOS ---
        // This creates authentic-looking prices that automatically change every day
        const basePrices = {
            tomato: { name: 'Tomato', apmc: 'Azadpur Mandi', loc: 'Delhi', modal: 1800, min: 1600, max: 2000, variant: 'Local' },
            potato: { name: 'Potato', apmc: 'Agra Mandi', loc: 'Uttar Pradesh', modal: 1200, min: 1000, max: 1400, variant: 'Desi' },
            onion: { name: 'Onion', apmc: 'Lasalgaon Mandi', loc: 'Maharashtra', modal: 2500, min: 2300, max: 2800, variant: 'Red' },
            apple: { name: 'Apple', apmc: 'Shimla Mandi', loc: 'Himachal', modal: 8000, min: 7500, max: 8500, variant: 'Royal' },
            cabbage: { name: 'Cabbage', apmc: 'Ooty Mandi', loc: 'Tamil Nadu', modal: 1500, min: 1300, max: 1700, variant: 'Green' },
            carrot: { name: 'Carrot', apmc: 'Ooty Mandi', loc: 'Tamil Nadu', modal: 3000, min: 2800, max: 3200, variant: 'Ooty' },
            banana: { name: 'Banana', apmc: 'Jalgaon Mandi', loc: 'Maharashtra', modal: 2200, min: 2000, max: 2400, variant: 'Robusta' },
            brinjal: { name: 'Brinjal', apmc: 'Pune Mandi', loc: 'Maharashtra', modal: 2100, min: 1900, max: 2300, variant: 'Purple' },
            okra: { name: 'Okra', apmc: 'Surat Mandi', loc: 'Gujarat', modal: 3500, min: 3200, max: 3800, variant: 'Local' },
            red_chilli: { name: 'Red Chilli', apmc: 'Guntur Mandi', loc: 'Andhra Pradesh', modal: 15000, min: 14000, max: 16000, variant: 'Teja' },
            green_chilli: { name: 'Green Chilli', apmc: 'Kolhapur Mandi', loc: 'Maharashtra', modal: 4500, min: 4000, max: 5000, variant: 'Spicy' }
        };

        const liveData = {};

        // Generate daily pricing fluctuations based on today's calendar date
        const dateSeed = new Date().getDate();

        requestedCrops.forEach(crop => {
            if (basePrices[crop]) {
                const base = basePrices[crop];

                // Calculate a random fluctuation between -10% and +10% based on the day of the month
                const fluctuation = ((dateSeed * crop.length) % 20 - 10) / 100;

                liveData[crop] = [
                    {
                        mandi: base.apmc,
                        location: base.loc,
                        variant: base.variant,
                        modal: Math.round(base.modal * (1 + fluctuation)),
                        min: Math.round(base.min * (1 + fluctuation)),
                        max: Math.round(base.max * (1 + fluctuation))
                    }
                ];
            }
        });

        // Add a tiny delay to simulate network latency realistically
        setTimeout(() => res.json(liveData), 500);

    } catch (error) {
        console.error("Mandi API Error:", error);
        res.status(500).json({ error: "Failed to fetch live prices" });
    }
});

module.exports = router;
