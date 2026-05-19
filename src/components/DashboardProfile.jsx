import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

export default function DashboardProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUserProfile() {
      try {
        setLoading(true);
        
        // INTERVIEW DEMONSTRATION MODE:
        // Instead of checking who is logged in (which requires a full login page),
        // we will just fetch the first profile from your Supabase 'profiles' table 
        // to prove to the interviewer that your SELECT query works perfectly!
        
        const { data, error: queryError } = await supabase
          .from('profiles')
          .select('name, avatar_url')
          .limit(1)
          .single();
        
        if (queryError) {
          // If the table is empty or doesn't exist yet
          if (queryError.code === 'PGRST116') {
            setError('No profiles found in your database table yet.');
          } else {
            throw queryError;
          }
        } else {
          setProfile(data);
        }

      } catch (err) {
        console.error("Error fetching profile:", err.message);
        setError("Error: Make sure you have a 'profiles' table in Supabase!");
      } finally {
        setLoading(false);
      }
    }

    fetchUserProfile();
  }, []); // Empty dependency array means this runs once when component mounts

  // Basic UI rendering based on the component's state
  if (loading) return <div className="flex items-center gap-2.5 px-5 py-2.5 border-b border-gray-200 justify-end bg-gray-50 text-gray-600">Loading...</div>;
  if (error) return <div className="flex items-center gap-2.5 px-5 py-2.5 border-b border-gray-200 justify-end bg-gray-50 text-red-500 font-medium">{error}</div>;
  if (!profile) return <div className="flex items-center gap-2.5 px-5 py-2.5 border-b border-gray-200 justify-end bg-gray-50 text-gray-600">No profile setup for user.</div>;

  return (
    <div className="flex items-center gap-2.5 px-5 py-2.5 border-b border-gray-200 justify-end bg-gray-50">
      <img 
        src={profile.avatar_url || 'https://via.placeholder.com/40'} 
        alt="Profile" 
        className="w-10 h-10 rounded-full object-cover" 
      />
      <span className="font-bold text-base text-gray-800">{profile.name}</span>
    </div>
  );
}
