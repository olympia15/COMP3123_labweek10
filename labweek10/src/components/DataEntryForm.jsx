import React, { useState} from 'react'
import './DataEntryForm.css';

const INITIAL_FORM_DATA = {
    name: "",
    email: "",
    address: "",
    city: "",
    province: "",
    postal_code: "",
    agreement: false
};

export default function DataEntryForm() {
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target;
        setFormData({
            ...formData,
            [name] : type === 'checkbox' ? checked : value
        });

    }

    const validateForm = () => {
        let formErrors = {};
        if(!formData.name.trim()) formErrors.name = "Name is required";
        if(!formData.email.trim()) formErrors.email = "Email is required";
        if(!formData.address.trim()) formErrors.address = "Address is required";
        if(!formData.city.trim()) formErrors.city = "City is required";
        if(!formData.province) formErrors.province = "Province is required";
        if(!formData.postal_code.trim()) formErrors.postal_code = "Postal Code is required";
        if(!formData.agreement) formErrors.agreement = "You must agree to the terms";
        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if(validateForm()){
            console.log("Form submitted:", formData);
            setSubmittedData(formData);
            setIsSubmitted(true);
            setFormData(INITIAL_FORM_DATA);
        }

    }

  return (
    <div className='form-container'>
        {isSubmitted ? (
            <div className='success-message'>
                <h2>You have been successfully registered!</h2>
                <div className='info-row'>
                    <span className='info-label'>Name: </span>
                    <span className='info-value'>{submittedData.name}</span>
                </div>
                <div className='info-row'>
                    <span className='info-label'>Email: </span>
                    <span className='info-value'>{submittedData.email}</span>
                </div>
                <div className='info-row'>
                    <span className='info-label'>Address: </span>
                    <span className='info-value'>{submittedData.address}</span>
                </div>
                <div className='info-row'>
                    <span className='info-label'>City: </span>
                    <span className='info-value'>{submittedData.city}</span>
                </div>
                <div className='info-row'>
                    <span className='info-label'>Province: </span>
                    <span className='info-value'>{submittedData.province}</span>
                </div>
                <div className='info-row'>
                    <span className='info-label'>Postal Code: </span>
                    <span className='info-value'>{submittedData.postal_code}</span>
                </div>
            </div>    
        ) : (
            <form onSubmit={handleSubmit} className='data-entry-form'>
            <div className='form-row'>
                <div classNmae='form-group'>
                    <label>Name: 
                    <input type="text" name="name" value={formData.name} onChange={handleChange}/>
                    </label>
                    {errors.name && <span style={{color: 'red'}}>{errors.name}</span>}
                </div>
                <div className='form-group'>
                    <label>Email: 
                    <input type="email" name="email" value={formData.email} onChange={handleChange}/>
                    </label>
                    {errors.email && <span style={{color: 'red'}}>{errors.email}</span>}
                </div>    
            </div>
            
            <div className='form-group full-width'>
                <label>Address: 
                <input type="text" name="address" value={formData.address} onChange={handleChange}/>
                </label>
                {errors.address && <span style={{color: 'red'}}>{errors.address}</span>}
            </div>

            <div className='form-row three-columns'>
                <div className='form-group'>        
                    <label>City: 
                    <input type="text" name="city" value={formData.city} onChange={handleChange}/>
                    </label>
                    {errors.city && <span style={{color: 'red'}}>{errors.city}</span>}
                </div>
                <div className='form-group'>        
                    <label>Province: 
                    <select name="province" value={formData.province} onChange={handleChange}>
                        <option value="">Select Province</option>
                        <option value="ON">Ontario</option>
                        <option value="QC">Quebec</option>
                        <option value="BC">British Columbia</option>
                        <option value="AB">Alberta</option>
                        <option value="MB">Manitoba</option>
                        <option value="SK">Saskatchewan</option>
                        <option value="NS">Nova Scotia</option>
                        <option value="NB">New Brunswick</option>
                        <option value="NL">Newfoundland and Labrador</option>
                        <option value="PE">Prince Edward Island</option>
                    </select>
                    </label>
                    {errors.province && <span style={{color: 'red'}}>{errors.province}</span>}
                </div>
                <div className='form-group'>        
                    <label>Postal Code: 
                    <input type="text" name="postal_code" value={formData.postal_code} onChange={handleChange}/>
                    </label>
                    {errors.postal_code && <span style={{color: 'red'}}>{errors.postal_code}</span>}
                </div>
            </div>

            <div className='form-group checkbox-group'>
                <label>
                <input type="checkbox" name="agreement" checked={formData.agreement} onChange={handleChange}/> Agree to Terms and Conditions
                </label>
                {errors.agreement && <span style={{color: 'red'}}>{errors.agreement}</span>}
            </div>

            <button type="submit" className='submit-btn'>Submit</button>
        </form>
        )}         
    </div>
  )
}
