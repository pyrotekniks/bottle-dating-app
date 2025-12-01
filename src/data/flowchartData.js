export const flowchartData = {
    nodes: [
        {
            id: 'start',
            text: "Does the bottle have a U.S. Government Health Warning?",
            type: 'question',
            options: [
                { label: 'Yes', nextId: 'health_warning_yes' },
                { label: 'No', nextId: 'health_warning_no' }
            ]
        },
        {
            id: 'health_warning_yes',
            text: "Likely Post-1989",
            type: 'result',
            description: "The presence of a government health warning indicates the bottle was produced after 1989."
        },
        {
            id: 'health_warning_no',
            text: "Does it say 'Federal Law Forbids Sale or Re-use of this Bottle'?",
            type: 'question',
            options: [
                { label: 'Yes', nextId: 'federal_law_yes' },
                { label: 'No', nextId: 'federal_law_no' }
            ]
        },
        {
            id: 'federal_law_yes',
            text: "Likely 1933–1964",
            type: 'result',
            description: "This phrase was required on liquor bottles sold in the US between 1933 and 1964."
        },
        {
            id: 'federal_law_no',
            text: "Does the bottle have a UPC/Barcode?",
            type: 'question',
            options: [
                { label: 'Yes', nextId: 'barcode_yes' },
                { label: 'No', nextId: 'barcode_no' }
            ]
        },
        {
            id: 'barcode_yes',
            text: "Likely mid-1980s or later",
            type: 'result',
            description: "UPC barcodes were widely adopted on consumer products starting in the 1980s."
        },
        {
            id: 'barcode_no',
            text: "Check Volume Statement",
            type: 'question',
            options: [
                { label: 'Imperial Only', nextId: 'imperial_only' },
                { label: 'Metric Only', nextId: 'metric_only' },
                { label: 'Both Imperial & Metric', nextId: 'both_units' }
            ]
        },
        {
            id: 'imperial_only',
            text: "Likely Pre-1979",
            type: 'result',
            description: "Bottles with only Imperial units (pints, quarts, gallons) are likely from before 1979."
        },
        {
            id: 'metric_only',
            text: "Likely Post-1979",
            type: 'result',
            description: "Metric-only labeling became standard after 1979."
        },
        {
            id: 'both_units',
            text: "Late 1970s/Early 1980s Transition",
            type: 'result',
            description: "Bottles with both units often date to the transition period in the late 70s and early 80s."
        },
        // Branch for Tax Stamp logic if 'Federal Law Forbids' was NO but we want to check for stamps anyway?
        // The original flowchart connects 'Federal Law Forbids' NO -> UPC check.
        // But there's also a path for Tax Stamps. Let's look at the SVG again.
        // SVG Path: Start -> Health Warning (No) -> Federal Law (No) -> UPC (No) -> Volume (Imperial) -> Tax Stamp Present?
        // Wait, the SVG shows:
        // Start -> Health Warning (No) -> Federal Law (No) -> UPC (No) -> Volume Check
        // Volume Check -> Imperial Only -> Tax Stamp Present?
        // Volume Check -> Metric Only -> Post-1979 (End)
        // Volume Check -> Both -> Transition (End)

        // So 'imperial_only' is NOT a result, it leads to Tax Stamp check.
        // Let me correct 'imperial_only' node.
    ]
};

// Correcting the logic based on re-reading the SVG structure in my head (and the file content I saw).
// Imperial Only -> Tax Stamp Present?
// Tax Stamp Present? -> Yes -> Which Tax Stamp Series?
// Tax Stamp Present? -> No -> Possibly Post-mid-1980s or Foreign/No Stamp

export const correctedFlowchartData = [
    {
        id: 'start',
        text: "Does the bottle have a U.S. Government Health Warning?",
        type: 'question',
        options: [
            { label: 'Yes', nextId: 'post_1989' },
            { label: 'No', nextId: 'federal_law_check' }
        ]
    },
    {
        id: 'post_1989',
        text: "Likely Post-1989",
        type: 'result',
        description: "The presence of a government health warning indicates the bottle was produced after 1989."
    },
    {
        id: 'federal_law_check',
        text: "Does it say 'Federal Law Forbids Sale or Re-use of this Bottle'?",
        type: 'question',
        options: [
            { label: 'Yes', nextId: '1933_1964' },
            { label: 'No', nextId: 'upc_check' }
        ]
    },
    {
        id: '1933_1964',
        text: "Likely 1933–1964",
        type: 'result',
        description: "This phrase was required on liquor bottles sold in the US between 1933 and 1964."
    },
    {
        id: 'upc_check',
        text: "Does the bottle have a UPC/Barcode?",
        type: 'question',
        options: [
            { label: 'Yes', nextId: 'mid_1980s' },
            { label: 'No', nextId: 'volume_check' }
        ]
    },
    {
        id: 'mid_1980s',
        text: "Likely mid-1980s or later",
        type: 'result',
        description: "UPC barcodes were widely adopted on consumer products starting in the 1980s."
    },
    {
        id: 'volume_check',
        text: "Check Volume Statement",
        type: 'question',
        options: [
            { label: 'Imperial Only', nextId: 'tax_stamp_check' },
            { label: 'Metric Only', nextId: 'post_1979' },
            { label: 'Both Imperial & Metric', nextId: 'transition_period' }
        ]
    },
    {
        id: 'post_1979',
        text: "Likely Post-1979",
        type: 'result',
        description: "Metric-only labeling became standard after 1979."
    },
    {
        id: 'transition_period',
        text: "Late 1970s/Early 1980s Transition",
        type: 'result',
        description: "Bottles with both units often date to the transition period in the late 70s and early 80s."
    },
    {
        id: 'tax_stamp_check',
        text: "Is a Tax Stamp Present?",
        type: 'question',
        options: [
            { label: 'Yes', nextId: 'tax_stamp_series' },
            { label: 'No', nextId: 'no_tax_stamp' }
        ]
    },
    {
        id: 'no_tax_stamp',
        text: "Possibly Post-mid-1980s or Foreign/No Stamp",
        type: 'result',
        description: "Lack of a tax stamp on an Imperial-only bottle is unusual for US liquor; could be foreign or a specific exemption."
    },
    {
        id: 'tax_stamp_series',
        text: "Which Tax Stamp Series?",
        type: 'question',
        options: [
            { label: 'No Series + Volume (1934–1944)', nextId: 'series_1934_1944' },
            { label: 'Series 111 + Volume (1945–1960)', nextId: 'series_1945_1960' },
            { label: 'Series 112 (1961–1977)', nextId: 'series_1961_1977' },
            { label: 'Series 112 + Bureau of ATF (1977–1982)', nextId: 'series_1977_1982' },
            { label: 'No Series + Bureau of ATF (1982–1985)', nextId: 'series_1982_1985' }
        ]
    },
    {
        id: 'series_1934_1944',
        text: "Likely 1934–1944",
        type: 'result',
        description: "Tax stamps with no series number and volume indication date to this period."
    },
    {
        id: 'series_1945_1960',
        text: "Likely 1945–1960",
        type: 'result',
        description: "Series 111 stamps were used during this post-war period."
    },
    {
        id: 'series_1961_1977',
        text: "Likely 1961–1977",
        type: 'result',
        description: "Series 112 stamps were introduced in 1961."
    },
    {
        id: 'series_1977_1982',
        text: "Likely 1977–1982",
        type: 'result',
        description: "The Bureau of Alcohol, Tobacco and Firearms (ATF) was mentioned on stamps starting in 1977."
    },
    {
        id: 'series_1982_1985',
        text: "Likely 1982–1985",
        type: 'result',
        description: "The final years of tax strips before they were abolished in 1985."
    }
];

export default correctedFlowchartData;
