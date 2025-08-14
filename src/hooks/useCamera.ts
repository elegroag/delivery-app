import { useState } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';

export const useCamera = () => {
    const [photoPath, setPhotoPath] = useState<string | null>(null);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(false);

    const takePhoto = async (prefix: string) => {
        try {
            setLoading(true);
            const image = await Camera.getPhoto({
                quality: 90,
                allowEditing: false,
                resultType: CameraResultType.Uri,
                source: CameraSource.Camera
            });

            if (image.webPath) {
                const fileName = `${prefix}_${Date.now()}.jpeg`;
                const savedFile = await Filesystem.writeFile({
                    path: fileName,
                    data: image.webPath,
                    directory: Directory.Data
                });

                setPhotoPath(savedFile.uri);
                return savedFile.uri;
            }
        } catch (err) {
            setError(err as Error);
            return null;
        } finally {
            setLoading(false);
        }
    };

    return { photoPath, takePhoto, loading, error };
};