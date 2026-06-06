import { NavigationContainer } from '@react-navigation/native';
import { PublicRoutes } from './PublicRoutes';
import { PrivateRoutes } from './PrivateRoutes';
import { useState } from 'react';


export const NavigationRoutes = () => {
    const [user, setUser] = useState(undefined)

    return (
        <NavigationContainer>
            {!user ? <PublicRoutes /> : <PrivateRoutes />}
        </NavigationContainer>
    )
}