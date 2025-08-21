import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import ProgramDetails from './ProgramDetails';

const TRAINING_SCHEMA = {
    programDetails: ["NameOfSponsoredOrg", ]
}

const CreateDefaultData = (schema ) => {
    const result = {};
    Object.keys(schema).forEach((section) => {
        result[section] = {};
        schema[section].forEach((field) => {
            result[section][field] = "";
        });
    });
    return result;

    
}

export default CreateDefaultData