import Header from '../Components/Header';
import Button from '../Components/Button';
import './Profile.css';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

export default function Profile() {
    const { user, setUser } = useContext(AuthContext);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState(null);
    const [uploadedUrl, setUploadedUrl] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setUploadError(null);
        setUploadedUrl(null);
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            setUploadError('Please choose an image first');
            return;
        }

        const formData = new FormData();
        formData.append('image', selectedFile);

        try {
            setUploading(true);
            setUploadError(null);

            const res = await axios.post('http://localhost:8080/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true
            });

            // backend (Cloudinary via multer) usually returns file info on req.file
            // try common fields for the uploaded url
            const url = res?.data?.url || res?.data?.secure_url || res?.data?.path || res?.data?.file?.path || null;
            setUploadedUrl(url);

            // optionally update user object if backend returns updated user
            if (res?.data?.user && setUser) setUser(res.data.user);

        } catch (err) {
            setUploadError(err?.response?.data || err.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <>
            <Header />
            <div id="profile-outer-box">
                <div className="profile-header">
                    <h2>Profile</h2>
                </div>

                <form id="profile-form" onSubmit={handleUpload}>
                    <label>Username</label>
                    <input type="text" placeholder="Username" value={user?.username || ''} readOnly />

                    <label>Email</label>
                    <input type="email" placeholder="Email" value={user?.email || ''} readOnly />

                    <label>Profile Picture</label>
                    <input type="file" accept="image/*" name="image" onChange={handleFileChange} />

                    {previewUrl && (
                        <div style={{ marginTop: 8 }}>
                            <img src={previewUrl} alt="preview" style={{ maxWidth: 200, maxHeight: 200 }} />
                        </div>
                    )}

                    {uploadError && <div style={{ color: 'red', marginTop: 8 }}>{uploadError}</div>}

                    <Button text={uploading ? 'Uploading...' : 'Upload Image'} />
                </form>

                {uploadedUrl && (
                    <div style={{ marginTop: 12 }}>
                        <strong>Uploaded Image:</strong>
                        <div>
                            <img src={uploadedUrl} alt="uploaded" style={{ maxWidth: 300, maxHeight: 300 }} />
                        </div>
                    </div>
                )}

                {user?.isPremium && (
                    <div className="premium-status">
                        <span>Premium User</span>
                    </div>
                )}
            </div>
        </>
    );
}