import React from 'react';
import Tooltip from '@mui/material/Tooltip';

const CustomTooltip = ({ title, children, placement = 'bottom' }) => {
    return (
        <Tooltip
            title={title}
            arrow
            placement={placement}
            componentsProps={{
                tooltip: {
                    sx: {
                        bgcolor: '#854CE6',
                        color: 'white',
                        fontSize: '14px',
                        borderRadius: '6px',
                        padding: '8px 12px',
                    },
                    arrow: {
                        sx: {
                            color: '#854CE6',
                        },
                    },
                },
            }}
        >
            {children}
        </Tooltip>
    );
};

export default CustomTooltip;
